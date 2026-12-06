package br.com.quedo.monitoring

import java.time.Instant
import java.time.ZoneId
import org.json.JSONObject

/**
 * O plano no nativo (spec 05, 4.3): o que vale a cada instante, com o app
 * fechado. No fim do teste sem Premium, o nativo para o serviço (e não o sobe
 * de novo, nem depois de religar), não manda "Proteção pausada", corta as
 * preventivas e limita os marcos, sem esperar o JS.
 *
 * As mesmas regras de `getNativePlanAccess` (src/domain/plan.ts), contra os
 * mesmos vetores (`src/domain/vectors/plan-native.json`) no JUnit e no Jest.
 * Sem nada do Android além do org.json.
 *
 * Assinatura paga nunca termina aqui: a renovação pode ter acontecido sem o app
 * abrir. Só o JS rebaixa, quando o serviço de assinatura confirma o fim.
 */
object PlanRules {
  /** No dia do aviso e no dia do fim do teste: uma vaga a menos, para a notificação do teste caber no limite de 6. */
  const val MAX_PREVENTIVE_ON_TRIAL_NOTICE_DAY = NotificationPlan.MAX_PREVENTIVE_PER_DAY - 1

  data class Plan(
    /** Último estado conhecido do Premium no JS. */
    val premium: Boolean,
    /** Fim do teste (ms); nulo sem teste. */
    val trialEndsAt: Long?,
    val freeMilestoneMaxDay: Int,
  )

  data class Access(
    /** Serviço de monitoramento e a vigilância dele ("Proteção pausada"). */
    val monitoring: Boolean,
    /** Preventivas permitidas no dia de `now`. */
    val maxPreventivePerDay: Int,
    /** Marcos com notificação até este dia; nulo = todos. */
    val milestoneMaxDay: Int?,
  )

  /** Sem o plano na configuração (gravada antes da Fase 6): tudo como antes. */
  val FULL = Access(monitoring = true, maxPreventivePerDay = NotificationPlan.MAX_PREVENTIVE_PER_DAY, milestoneMaxDay = null)

  /** Gratuito: sem Premium e com o teste terminado (o fim é exclusivo) ou sem teste. */
  fun isFree(plan: Plan, now: Long): Boolean =
    !plan.premium && (plan.trialEndsAt == null || now >= plan.trialEndsAt)

  fun access(plan: Plan?, now: Long, zone: ZoneId): Access {
    if (plan == null) return FULL
    if (isFree(plan, now)) {
      return Access(monitoring = false, maxPreventivePerDay = 0, milestoneMaxDay = plan.freeMilestoneMaxDay)
    }
    val ends = plan.trialEndsAt
    if (!plan.premium && ends != null) {
      val today = Instant.ofEpochMilli(now).atZone(zone).toLocalDate()
      val endDay = Instant.ofEpochMilli(ends).atZone(zone).toLocalDate()
      if (today == endDay || today == endDay.minusDays(1)) {
        return FULL.copy(maxPreventivePerDay = MAX_PREVENTIVE_ON_TRIAL_NOTICE_DAY)
      }
    }
    return FULL
  }

  /** O plano da configuração do JS (`MonitoringConfig.plan`); nulo se não vier ou estiver fora do formato. */
  fun planFrom(config: JSONObject?): Plan? {
    val plan = config?.optJSONObject("plan") ?: return null
    if (!plan.has("premium") || !plan.has("trialEndsAt")) return null
    val maxDay = plan.optInt("freeMilestoneMaxDay", -1)
    if (maxDay < 0) return null
    return Plan(
      premium = plan.optBoolean("premium", false),
      trialEndsAt = if (plan.isNull("trialEndsAt")) null else plan.optLong("trialEndsAt"),
      freeMilestoneMaxDay = maxDay,
    )
  }

  /** O monitoramento pode rodar agora, pela configuração guardada? */
  fun monitoringAllowed(config: JSONObject?, now: Long, zone: ZoneId = ZoneId.systemDefault()): Boolean =
    access(planFrom(config), now, zone).monitoring
}
