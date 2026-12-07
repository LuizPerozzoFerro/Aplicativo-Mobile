package br.com.quedo.monitoring

import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.Handler
import android.os.HandlerThread
import android.os.IBinder

/**
 * Serviço em primeiro plano do monitoramento (spec 03, seção 5.1), do tipo
 * `specialUse`: nenhum tipo catalogado descreve "observar o uso de outros
 * apps", e o `dataSync` tem teto de 6 horas por dia desde o Android 15 (A2 do
 * protótipo). A justificativa em inglês está no manifesto do módulo.
 *
 * A cada verificação roda as regras do momento (`MomentRunner`) e, se for o
 * caso, mostra a tela de interrupção (`InterruptionPresenter`).
 *
 * O processo pode morrer a qualquer momento e o sistema recria o serviço
 * (`START_STICKY`, I-31): tudo o que importa vai para `MonitoringState`.
 */
class MonitoringService : Service() {

  /** De onde veio o início, para o evento `service_started` (`ServiceStartOrigin` no JS). */
  enum class Origin(val value: String) { APP("app"), BOOT("boot"), UPDATE("update") }

  companion object {
    /**
     * Intervalo entre verificações. O do protótipo, que custou 0,16% do
     * consumo do aparelho num dia de uso leve (T6).
     */
    const val CHECK_INTERVAL_MS = 20_000L

    /** Se o serviço está vivo neste processo. */
    @Volatile
    var isRunning = false
      private set

    private const val EXTRA_ORIGIN = "br.com.quedo.monitoring.ORIGIN"

    /** Pelo app (com uma tela visível) ou pelo boot, que o Android também permite. */
    fun start(context: Context, origin: Origin) {
      MonitoringState.recordStartRequested(context, System.currentTimeMillis())
      context.startForegroundService(
        Intent(context, MonitoringService::class.java).putExtra(EXTRA_ORIGIN, origin.value)
      )
    }

    fun stop(context: Context) {
      context.stopService(Intent(context, MonitoringService::class.java))
    }
  }

  private var thread: HandlerThread? = null
  private var handler: Handler? = null

  private val check = object : Runnable {
    override fun run() {
      // Uma verificação que falha não pode parar as próximas.
      runCatching { checkOnce() }
      handler?.postDelayed(this, CHECK_INTERVAL_MS)
    }
  }

  /**
   * Tela apagada: as notificações do app viram neutras antes da tela bloqueada.
   * Desbloqueio: o que venceu sai na hora e as neutras viram completas, sem
   * esperar a próxima verificação (até 20 s). M12.
   */
  private val unlocked = object : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
      val service = this@MonitoringService
      when (intent.action) {
        Intent.ACTION_SCREEN_OFF -> handler?.post { runCatching { Notifier.hideVisible(service) } }
        Intent.ACTION_USER_PRESENT -> handler?.post { runCatching { NotificationCenter.onUnlock(service) } }
      }
    }
  }
  private var unlockRegistered = false

  override fun onBind(intent: Intent?): IBinder? = null

  override fun onCreate() {
    super.onCreate()
    // Precisa vir logo: o Android dá poucos segundos entre o
    // startForegroundService e o startForeground.
    Notifier.ensureChannels(this)
    startForeground(
      Notifier.ONGOING_NOTIFICATION_ID,
      Notifier.ongoingNotification(this),
      ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE
    )

    // Recriado pelo sistema depois de o monitoramento ter sido desligado, ou
    // com o teste terminado sem Premium (spec 05, 4.3): sai.
    if (!MonitoringState.isActive(this) || !planAllowsMonitoring()) {
      stopSelf()
      return
    }

    isRunning = true
    MonitoringState.recordServiceStart(this, System.currentTimeMillis())
    MomentRunner.onServiceStart(this)

    // A leitura percorre os eventos de uso: fora da thread principal, para não
    // arriscar um ANR.
    val worker = HandlerThread("quedo-monitoring").apply { start() }
    thread = worker
    handler = Handler(worker.looper).also { it.post(check) }

    val filter = IntentFilter().apply {
      addAction(Intent.ACTION_USER_PRESENT)
      addAction(Intent.ACTION_SCREEN_OFF)
    }
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
      registerReceiver(unlocked, filter, Context.RECEIVER_NOT_EXPORTED)
    } else {
      @Suppress("UnspecifiedRegisterReceiverFlag")
      registerReceiver(unlocked, filter)
    }
    unlockRegistered = true
  }

  /** Se o `service_started` desta criação já foi gravado. */
  private var startRecorded = false

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    if (isRunning && !startRecorded) {
      startRecorded = true
      // Sem intent: o sistema recriou o serviço depois de matar o processo
      // (START_STICKY, I-31).
      val origin = intent?.getStringExtra(EXTRA_ORIGIN) ?: "restart"
      EventStore.append(this, "service_started", mapOf("origin" to origin))
    }
    return START_STICKY
  }

  override fun onDestroy() {
    if (unlockRegistered) {
      runCatching { unregisterReceiver(unlocked) }
      unlockRegistered = false
    }
    InterruptionPresenter.close(this)
    handler?.removeCallbacks(check)
    thread?.quitSafely()
    thread = null
    handler = null
    isRunning = false
    super.onDestroy()
  }

  private fun planAllowsMonitoring(): Boolean =
    PlanRules.monitoringAllowed(ConfigStore.get(this), System.currentTimeMillis())

  private fun checkOnce() {
    // Fim do teste sem Premium, com o app fechado (spec 05, 4.3): para de
    // propósito, sem "Proteção pausada" (a vigilância consulta o mesmo plano) e
    // sem voltar (START_STICKY não recria um serviço parado pelo stopSelf).
    if (!planAllowsMonitoring()) {
      // A notificação de fim do teste sai agora, pelo próprio serviço que viu o
      // fim (spec 05, 5.3). Com a economia de energia ligada, o alarme do fim
      // fica retido até o app voltar à tela (visto no S22, 07/12/2026); o
      // alarme continua valendo quando o serviço não está rodando.
      runCatching { NotificationCenter.run(this) }
      stopSelf()
      return
    }
    MonitoringState.recordCheck(this, System.currentTimeMillis())
    ProtectionWatch.run(this)
    // Sem o acesso ao uso não há o que medir, e a notificação de "Proteção
    // ativa" estaria errada. Continua "ligado": o app religa ao ganhar a permissão.
    if (!Permissions.hasUsageAccess(this)) {
      stopSelf()
      return
    }
    MomentRunner.check(this)
    NotificationCenter.onServiceCheck(this)
  }
}
