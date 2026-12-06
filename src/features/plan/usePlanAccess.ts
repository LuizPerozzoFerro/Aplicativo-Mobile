import { getPlanAccess, type PlanAccess, type PlanState } from '@/domain/plan';

import { usePlanSummary } from './usePlanSummary';

/** O plano atual e o que ele permite (spec 05, 5.1), para as telas. */
export function usePlanAccess(): { state: PlanState; access: PlanAccess } {
  const { state } = usePlanSummary();
  return { state, access: getPlanAccess(state) };
}
