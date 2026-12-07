package br.com.quedo.monitoring

import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import org.json.JSONArray
import org.json.JSONObject

/**
 * Quais lembretes saem e quando acordar de novo (spec 03, 5.4; marco: spec 04,
 * 5.5). Sem nada do Android além do org.json, para os testes JUnit. O estado
 * cabe num JSON, porque o processo morre e o aparelho reinicia.
 *
 * Um alarme só: o do próximo lembrete ou, no máximo, o da próxima meia-noite.
 */
object NotificationPlan {
  const val RESTART_MINUTES = 9 * 60
  const val MAX_PROACTIVE_PER_DAY = 6
  const val MAX_PREVENTIVE_PER_DAY = 4

  /**
   * Quanto tempo uma preventiva atrasada ainda faz sentido. O sistema pode
   * atrasar um alarme inexato em até uma hora, e mais em economia profunda.
   * Passado isso (ou depois de religar o aparelho), ela é pulada.
   */
  const val PREVENTIVE_MISS_WINDOW_MS = 90 * 60_000L

  /**
   * Até quando a notificação de fim do teste ainda sai depois do fim (spec 05,
   * 5.3): cobre o aparelho desligado ou sem permissão de notificação no
   * instante do fim. Passado isso, a tela de transição basta.
   */
  const val TRIAL_ENDED_WINDOW_MS = 24 * 60 * 60_000L

  data class CheckIn(val compulsionId: Int, val minutes: Int, val answeredDayKey: String?)

  data class Config(
    val checkIn: CheckIn?,
    /** 0 = domingo, como no JS. */
    val weekdays: Set<Int>,
    val startMinutes: List<Int>,
    val restartDayKeys: Set<String>,
    /**
     * Compulsões e dias dos marcos (spec 04, 5.10). Vazio com uma configuração
     * anterior à Fase 5, sem os textos da notificação de marco.
     */
    val milestones: List<MilestoneRules.Compulsion> = emptyList(),
    /**
     * Plano (spec 05, 4.3): no fim do teste sem Premium, sem preventivas e com
     * os marcos até 7 dias. Nulo com uma configuração anterior à Fase 6.
     */
    val plan: PlanRules.Plan? = null,
    /**
     * Com os textos das duas notificações do teste (spec 05, 5.2 e 5.3). Falso
     * com uma configuração anterior à Fase 6, passo 5: o nativo não tem o que
     * mostrar.
     */
    val trialNotices: Boolean = false,
  )

  /** Quebra vista pelo nativo; sai quando o JS importa o evento dela (`eventId`). */
  data class SeenBreak(val compulsionId: Int, val dayKey: String, val eventId: String)

  sealed class Item {
    data object CheckInDue : Item()

    data object Restart : Item()

    data class Preventive(val minutes: Int) : Item()

    /** Uma só por dia, mesmo com marco em várias compulsões (spec 04, 5.5). */
    data object Milestone : Item()

    /** Um dia antes do fim do teste, às 9h ou no primeiro desbloqueio depois (spec 05, 5.2). */
    data object TrialWarning : Item()

    /** No fim do teste (spec 05, 5.3); uma vez por teste (`endsAt`). */
    data class TrialEnded(val endsAt: Long) : Item()
  }

  class State(
    var dayKey: String? = null,
    var checkInSent: Boolean = false,
    /** Respondido pela notificação: o JS só fica sabendo ao abrir o app. */
    var checkInAnswered: Boolean = false,
    var restartSent: Boolean = false,
    /** Recomeço vencido, esperando o desbloqueio. */
    var restartWaiting: Boolean = false,
    var proactiveSent: Int = 0,
    val preventiveSent: MutableSet<Int> = HashSet(),
    /** Quebras vistas pelo nativo antes de o JS importar (dia do recomeço). */
    val nativeRestartDays: MutableSet<String> = HashSet(),
    /** Motivos de "proteção pausada" já avisados hoje. */
    val protectionReasons: MutableSet<String> = HashSet(),
    var milestoneSent: Boolean = false,
    /** Marco vencido, esperando o desbloqueio (como o recomeço). */
    var milestoneWaiting: Boolean = false,
    /** Quebras vistas pelo nativo e ainda não importadas pelo JS (spec 04, 4.3). */
    val seenBreaks: MutableList<SeenBreak> = ArrayList(),
    var trialWarningSent: Boolean = false,
    /** Aviso do teste vencido, esperando o desbloqueio (como o recomeço). */
    var trialWarningWaiting: Boolean = false,
    /** Fim do teste já avisado (o `trialEndsAt` dele). Não zera na troca de dia. */
    var trialEndNotifiedFor: Long? = null,
  ) {
    fun toJson(): JSONObject = JSONObject()
      .put("dayKey", dayKey ?: JSONObject.NULL)
      .put("checkInSent", checkInSent)
      .put("checkInAnswered", checkInAnswered)
      .put("restartSent", restartSent)
      .put("restartWaiting", restartWaiting)
      .put("proactiveSent", proactiveSent)
      .put("preventiveSent", JSONArray(preventiveSent.toList()))
      .put("nativeRestartDays", JSONArray(nativeRestartDays.toList()))
      .put("protectionReasons", JSONArray(protectionReasons.toList()))
      .put("milestoneSent", milestoneSent)
      .put("milestoneWaiting", milestoneWaiting)
      .put("trialWarningSent", trialWarningSent)
      .put("trialWarningWaiting", trialWarningWaiting)
      .put("trialEndNotifiedFor", trialEndNotifiedFor ?: JSONObject.NULL)
      .put(
        "seenBreaks",
        JSONArray(
          seenBreaks.map {
            JSONObject().put("compulsionId", it.compulsionId).put("dayKey", it.dayKey).put("eventId", it.eventId)
          },
        ),
      )

    companion object {
      fun fromJson(json: JSONObject): State {
        val state = State(
          dayKey = if (json.isNull("dayKey")) null else json.getString("dayKey"),
          checkInSent = json.getBoolean("checkInSent"),
          checkInAnswered = json.getBoolean("checkInAnswered"),
          restartSent = json.getBoolean("restartSent"),
          restartWaiting = json.getBoolean("restartWaiting"),
          proactiveSent = json.getInt("proactiveSent"),
        )
        val preventive = json.getJSONArray("preventiveSent")
        for (i in 0 until preventive.length()) state.preventiveSent.add(preventive.getInt(i))
        val days = json.getJSONArray("nativeRestartDays")
        for (i in 0 until days.length()) state.nativeRestartDays.add(days.getString(i))
        val reasons = json.getJSONArray("protectionReasons")
        for (i in 0 until reasons.length()) state.protectionReasons.add(reasons.getString(i))
        // Campos da Fase 5: um estado gravado antes deles continua valendo.
        state.milestoneSent = json.optBoolean("milestoneSent", false)
        state.milestoneWaiting = json.optBoolean("milestoneWaiting", false)
        // Campos da Fase 6: idem.
        state.trialWarningSent = json.optBoolean("trialWarningSent", false)
        state.trialWarningWaiting = json.optBoolean("trialWarningWaiting", false)
        state.trialEndNotifiedFor =
          if (!json.has("trialEndNotifiedFor") || json.isNull("trialEndNotifiedFor")) null else json.getLong("trialEndNotifiedFor")
        json.optJSONArray("seenBreaks")?.let { seen ->
          for (i in 0 until seen.length()) {
            val item = seen.getJSONObject(i)
            state.seenBreaks.add(SeenBreak(item.getInt("compulsionId"), item.getString("dayKey"), item.getString("eventId")))
          }
        }
        return state
      }
    }
  }

  private fun date(now: Long, zone: ZoneId): LocalDate =
    Instant.ofEpochMilli(now).atZone(zone).toLocalDate()

  /** Instante de um horário do dia. Numa hora que não existe (horário de verão), o seguinte válido. */
  private fun at(date: LocalDate, minutes: Int, zone: ZoneId): Long =
    date.atStartOfDay().plusMinutes(minutes.toLong()).atZone(zone).toInstant().toEpochMilli()

  /** Muda de dia: zera o que é do dia. Devolve verdadeiro se mudou. */
  fun enterDay(state: State, now: Long, zone: ZoneId): Boolean {
    val today = date(now, zone).toString()
    if (state.dayKey == today) return false
    val hadDay = state.dayKey != null
    state.dayKey = today
    state.checkInSent = false
    state.checkInAnswered = false
    state.restartSent = false
    state.restartWaiting = false
    state.proactiveSent = 0
    state.preventiveSent.clear()
    state.protectionReasons.clear()
    state.milestoneSent = false
    state.milestoneWaiting = false
    state.trialWarningSent = false
    state.trialWarningWaiting = false
    state.nativeRestartDays.removeAll { it < today }
    return hadDay
  }

  private fun checkInPending(config: Config, state: State, today: String): Boolean {
    val checkIn = config.checkIn ?: return false
    return !state.checkInSent && !state.checkInAnswered && checkIn.answeredDayKey != today
  }

  private fun restartPending(config: Config, state: State, today: String): Boolean =
    !state.restartSent && (today in config.restartDayKeys || today in state.nativeRestartDays)

  /**
   * Marco de hoje ainda não enviado, pelas regras de `MilestoneRules` (vetores
   * compartilhados), com o corte do plano neste instante.
   */
  private fun milestonePending(config: Config, state: State, today: String, now: Long, zone: ZoneId): Boolean =
    !state.milestoneSent &&
      config.milestones.isNotEmpty() &&
      MilestoneRules.today(
        today,
        config.milestones,
        state.seenBreaks.map { MilestoneRules.NativeBreak(it.compulsionId, it.dayKey) },
        PlanRules.access(config.plan, now, zone).milestoneMaxDay,
      ).due

  /** Fim do teste que ainda pode ser avisado: sem Premium e com os textos. */
  private fun trialEndsAt(config: Config): Long? {
    val plan = config.plan ?: return null
    return if (config.trialNotices && !plan.premium) plan.trialEndsAt else null
  }

  /** Hoje é a véspera do fim do teste, o teste ainda vale e o aviso não saiu. */
  private fun trialWarningPending(config: Config, state: State, today: LocalDate, now: Long, zone: ZoneId): Boolean {
    val ends = trialEndsAt(config) ?: return false
    return !state.trialWarningSent && now < ends && today == date(ends, zone).minusDays(1)
  }

  /** O teste terminou há menos de `TRIAL_ENDED_WINDOW_MS` e esse fim ainda não foi avisado. */
  private fun trialEndedPending(config: Config, state: State, now: Long): Boolean {
    val ends = trialEndsAt(config) ?: return false
    return now >= ends && now - ends <= TRIAL_ENDED_WINDOW_MS && state.trialEndNotifiedFor != ends
  }

  private fun preventiveToday(config: Config, today: LocalDate): List<Int> {
    // DayOfWeek: segunda = 1 ... domingo = 7.
    if (today.dayOfWeek.value % 7 !in config.weekdays) return emptyList()
    return config.startMinutes
  }

  /** O que deve sair agora. Chamar depois de `enterDay`. */
  fun due(config: Config, state: State, now: Long, zone: ZoneId): List<Item> {
    val today = date(now, zone)
    val key = today.toString()
    val items = ArrayList<Item>()
    var total = state.proactiveSent

    val checkIn = config.checkIn
    if (checkIn != null && checkInPending(config, state, key) && now >= at(today, checkIn.minutes, zone)) {
      if (total < MAX_PROACTIVE_PER_DAY) {
        items.add(Item.CheckInDue)
        total += 1
      }
    }
    if (restartPending(config, state, key) && now >= at(today, RESTART_MINUTES, zone)) {
      if (total < MAX_PROACTIVE_PER_DAY) {
        items.add(Item.Restart)
        total += 1
      }
    }
    // Usa a vaga garantida do recomeço, que nunca sai no mesmo dia (spec 04, 5.5).
    if (milestonePending(config, state, key, now, zone) && now >= at(today, RESTART_MINUTES, zone)) {
      if (total < MAX_PROACTIVE_PER_DAY) {
        items.add(Item.Milestone)
        total += 1
      }
    }
    // Notificações do teste: cabem no limite de 6, porque nesses dias as preventivas
    // ficam com no máximo 3 (PlanRules) e o recomeço e o marco nunca saem juntos.
    if (trialWarningPending(config, state, today, now, zone) && now >= at(today, RESTART_MINUTES, zone)) {
      if (total < MAX_PROACTIVE_PER_DAY) {
        items.add(Item.TrialWarning)
        total += 1
      }
    }
    if (trialEndedPending(config, state, now)) {
      if (total < MAX_PROACTIVE_PER_DAY) {
        items.add(Item.TrialEnded(requireNotNull(trialEndsAt(config))))
        total += 1
      }
    }
    var preventive = state.preventiveSent.size
    // Pelo plano neste instante: nenhuma no gratuito, 3 nos dias do aviso e do fim do teste.
    val maxPreventive = PlanRules.access(config.plan, now, zone).maxPreventivePerDay
    for (minutes in preventiveToday(config, today)) {
      if (minutes in state.preventiveSent) continue
      val start = at(today, minutes, zone)
      if (now < start || now - start > PREVENTIVE_MISS_WINDOW_MS) continue
      if (preventive >= maxPreventive || total >= MAX_PROACTIVE_PER_DAY) break
      items.add(Item.Preventive(minutes))
      preventive += 1
      total += 1
    }
    return items
  }

  fun markSent(state: State, item: Item) {
    when (item) {
      Item.CheckInDue -> state.checkInSent = true
      Item.Restart -> {
        state.restartSent = true
        state.restartWaiting = false
      }
      is Item.Preventive -> state.preventiveSent.add(item.minutes)
      Item.Milestone -> {
        state.milestoneSent = true
        state.milestoneWaiting = false
      }
      Item.TrialWarning -> {
        state.trialWarningSent = true
        state.trialWarningWaiting = false
      }
      is Item.TrialEnded -> state.trialEndNotifiedFor = item.endsAt
    }
    state.proactiveSent += 1
  }

  /** Quando acordar de novo: o próximo lembrete de hoje ou, no máximo, a próxima meia-noite. */
  fun nextWake(config: Config, state: State, now: Long, zone: ZoneId): Long {
    val today = date(now, zone)
    val key = today.toString()
    val candidates = ArrayList<Long>()
    candidates.add(today.plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli())

    config.checkIn?.let {
      if (checkInPending(config, state, key)) candidates.add(at(today, it.minutes, zone))
    }
    if (restartPending(config, state, key)) candidates.add(at(today, RESTART_MINUTES, zone))
    if (milestonePending(config, state, key, now, zone)) candidates.add(at(today, RESTART_MINUTES, zone))
    if (trialWarningPending(config, state, today, now, zone)) candidates.add(at(today, RESTART_MINUTES, zone))
    for (minutes in preventiveToday(config, today)) {
      if (minutes in state.preventiveSent) continue
      val start = at(today, minutes, zone)
      // Sem preventiva permitida naquele instante (gratuito), não há por que acordar.
      if (PlanRules.access(config.plan, start, zone).maxPreventivePerDay > 0) candidates.add(start)
    }
    // Fim do teste sem Premium: o nativo acorda no instante do fim (spec 05, 4.3).
    config.plan?.let { plan ->
      val ends = plan.trialEndsAt
      if (!plan.premium && ends != null) candidates.add(ends)
    }
    return candidates.filter { it > now }.min()
  }

  /** O plano a partir da configuração do JS (`MonitoringConfig`). */
  fun configFrom(json: JSONObject): Config {
    val compulsions = json.getJSONArray("compulsions")
    val checkInId = if (json.isNull("checkInCompulsionId")) null else json.getInt("checkInCompulsionId")
    val checkIn = if (checkInId != null && !json.isNull("checkInMinutes")) {
      val answered = (0 until compulsions.length())
        .map { compulsions.getJSONObject(it) }
        .firstOrNull { it.getInt("id") == checkInId }
        ?.let { if (it.isNull("checkInAnsweredDayKey")) null else it.getString("checkInAnsweredDayKey") }
      CheckIn(checkInId, json.getInt("checkInMinutes"), answered)
    } else {
      null
    }
    val preventive = json.getJSONObject("preventive")
    val weekdays = preventive.getJSONArray("weekdays")
    val starts = preventive.getJSONArray("startMinutes")
    val restart = json.getJSONArray("restartDayKeys")
    return Config(
      checkIn = checkIn,
      weekdays = (0 until weekdays.length()).map { weekdays.getInt(it) }.toSet(),
      startMinutes = (0 until starts.length()).map { starts.getInt(it) },
      restartDayKeys = (0 until restart.length()).map { restart.getString(it) }.toSet(),
      milestones = milestonesFrom(json),
      plan = PlanRules.planFrom(json),
      trialNotices = hasTrialTexts(json),
    )
  }

  /** Os textos das duas notificações do teste vieram (spec 05, 5.2 e 5.3)? */
  private fun hasTrialTexts(json: JSONObject): Boolean {
    val texts = json.optJSONObject("texts")?.optJSONObject("notifications") ?: return false
    return listOf("trialWarning", "trialEnded").all { kind ->
      val copy = texts.optJSONObject(kind)
      copy != null && copy.optString("title").isNotBlank() && copy.optString("text").isNotBlank()
    }
  }

  private fun JSONObject.optDayKey(name: String): String? =
    if (isNull(name)) null else optString(name).takeIf { it.isNotEmpty() }

  /**
   * Compulsões com dias de marco. Sem os textos da notificação de marco (uma
   * configuração gravada antes da Fase 5), nenhuma: o nativo não tem o que mostrar.
   */
  private fun milestonesFrom(json: JSONObject): List<MilestoneRules.Compulsion> {
    val texts = json.optJSONObject("texts")?.optJSONObject("notifications")?.optJSONObject("milestone")
    if (texts == null || texts.optString("title").isBlank() || texts.optString("text").isBlank()) return emptyList()
    val compulsions = json.getJSONArray("compulsions")
    return (0 until compulsions.length()).mapNotNull {
      val item = compulsions.getJSONObject(it)
      val days = item.optJSONArray("milestoneDays") ?: return@mapNotNull null
      MilestoneRules.Compulsion(
        id = item.getInt("id"),
        streakBaseDayKey = item.getString("streakBaseDayKey"),
        streakBaseIsBreak = item.optBoolean("streakBaseIsBreak", false),
        milestoneDays = (0 until days.length()).map { i -> days.getInt(i) }.toSet(),
        quietUntilDayKey = item.optDayKey("milestoneQuietUntilDayKey"),
        celebratedOnDayKey = item.optDayKey("milestoneCelebratedOnDayKey"),
      )
    }
  }

  /** O recomeço vale se havia streak a perder: 1 dia ou mais até hoje (spec 03, 5.4). */
  fun hadStreak(streakBaseDayKey: String, today: String): Boolean =
    LocalDate.parse(streakBaseDayKey).isBefore(LocalDate.parse(today))

  fun nextDay(today: String): String = LocalDate.parse(today).plusDays(1).toString()
}
