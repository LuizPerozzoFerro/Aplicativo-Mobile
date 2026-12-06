package br.com.quedo.monitoring

import java.time.ZoneId
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * O plano que vem do JS (spec 05, 4.3). As regras em si estão nos vetores
 * compartilhados (`plan-native.json`, em `VectorsTest`).
 */
class PlanRulesTest {
  private val zone = ZoneId.of("America/Sao_Paulo")
  private val endsAt = 1_797_100_362_000L

  private fun config(plan: JSONObject?): JSONObject =
    JSONObject().put("version", 1).also { if (plan != null) it.put("plan", plan) }

  private fun plan(premium: Boolean = false, trialEndsAt: Any? = endsAt, maxDay: Any? = 7): JSONObject =
    JSONObject()
      .put("premium", premium)
      .put("trialEndsAt", trialEndsAt ?: JSONObject.NULL)
      .put("freeMilestoneMaxDay", maxDay ?: JSONObject.NULL)

  @Test
  fun readsThePlanTheJsSends() {
    assertEquals(PlanRules.Plan(false, endsAt, 7), PlanRules.planFrom(config(plan())))
    assertEquals(PlanRules.Plan(true, null, 7), PlanRules.planFrom(config(plan(premium = true, trialEndsAt = null))))
  }

  @Test
  fun withoutThePlanEverythingAsBefore() {
    assertNull(PlanRules.planFrom(config(null)))
    assertNull(PlanRules.planFrom(null))
    assertTrue(PlanRules.monitoringAllowed(config(null), endsAt + 1, zone))
    assertTrue(PlanRules.monitoringAllowed(null, endsAt + 1, zone))
  }

  @Test
  fun monitoringStopsExactlyAtTheEndOfTheTrial() {
    assertTrue(PlanRules.monitoringAllowed(config(plan()), endsAt - 1, zone))
    assertFalse(PlanRules.monitoringAllowed(config(plan()), endsAt, zone))
    assertFalse(PlanRules.monitoringAllowed(config(plan()), endsAt + 30L * 24 * 3_600_000, zone))
  }

  @Test
  fun paidSubscriptionNeverStopsInTheNative() {
    assertTrue(PlanRules.monitoringAllowed(config(plan(premium = true)), endsAt + 365L * 24 * 3_600_000, zone))
  }

  @Test
  fun configurationKeepsThePlan() {
    val json = JSONObject()
      .put("compulsions", org.json.JSONArray())
      .put("checkInCompulsionId", JSONObject.NULL)
      .put("checkInMinutes", JSONObject.NULL)
      .put("preventive", JSONObject().put("weekdays", org.json.JSONArray()).put("startMinutes", org.json.JSONArray()))
      .put("restartDayKeys", org.json.JSONArray())
      .put("plan", plan())
    assertEquals(PlanRules.Plan(false, endsAt, 7), NotificationPlan.configFrom(json).plan)
    json.remove("plan")
    assertNull(NotificationPlan.configFrom(json).plan)
  }
}
