import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking } from 'react-native';

import {
  getSubscription,
  MANAGE_SUBSCRIPTIONS_URL,
  type SubscriptionFailure,
  type SubscriptionPeriod,
} from '@/subscription';

import { getAppPremiumTracker } from './usePremium';

export type SubscriptionBusy = 'purchase' | 'restore' | null;

/** Aviso depois de uma ação: informação (pendente, restaurado) ou erro. */
export type SubscriptionMessage = { readonly tone: 'info' | 'error'; readonly text: string };

/**
 * Comprar, restaurar e gerenciar a assinatura (spec 05, 5.5 e 5.6), com os
 * avisos de cada resultado. A compra cancelada pelo usuário não mostra nada.
 * Depois de cada ação, o último estado conhecido do Premium é consultado de
 * novo (as telas acompanham pelo usePremium).
 */
export function useSubscriptionActions() {
  const { t } = useTranslation('subscription');
  const [busy, setBusy] = useState<SubscriptionBusy>(null);
  const [message, setMessage] = useState<SubscriptionMessage | null>(null);
  const [purchased, setPurchased] = useState(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // Chaves literais (o teste de chaves recusa chave montada).
  const failureText = useCallback(
    (reason: SubscriptionFailure) => {
      const texts = {
        network: t('results.failed.network'),
        not_allowed: t('results.failed.not_allowed'),
        unavailable: t('results.failed.unavailable'),
        already_owned: t('results.failed.already_owned'),
        store: t('results.failed.store'),
        unknown: t('results.failed.unknown'),
      } satisfies Record<SubscriptionFailure, string>;
      return texts[reason];
    },
    [t],
  );

  const run = useCallback(
    async (kind: Exclude<SubscriptionBusy, null>, action: () => Promise<void>) => {
      if (busy !== null) return;
      setBusy(kind);
      setMessage(null);
      try {
        await action();
      } finally {
        void getAppPremiumTracker().refresh();
        if (mounted.current) setBusy(null);
      }
    },
    [busy],
  );

  const purchase = useCallback(
    (period: SubscriptionPeriod) =>
      run('purchase', async () => {
        const outcome = await getSubscription().purchase(period);
        if (!mounted.current) return;
        if (outcome.status === 'purchased') {
          setPurchased(true);
        } else if (outcome.status === 'pending') {
          setMessage({ tone: 'info', text: t('results.pending') });
        } else if (outcome.status === 'failed') {
          setMessage({ tone: 'error', text: failureText(outcome.reason) });
        }
        // Cancelada pelo usuário: sem mensagem (spec 05, 5.5).
      }),
    [run, t, failureText],
  );

  const restore = useCallback(
    () =>
      run('restore', async () => {
        const outcome = await getSubscription().restore();
        if (!mounted.current) return;
        if (outcome.status === 'restored') {
          setMessage({ tone: 'info', text: t('results.restored') });
        } else if (outcome.status === 'nothing_to_restore') {
          setMessage({ tone: 'info', text: t('results.nothingToRestore') });
        } else {
          setMessage({ tone: 'error', text: failureText(outcome.reason) });
        }
      }),
    [run, t, failureText],
  );

  const manage = useCallback(async () => {
    try {
      await Linking.openURL(MANAGE_SUBSCRIPTIONS_URL);
    } catch {
      if (mounted.current) setMessage({ tone: 'error', text: t('status.manageError') });
    }
  }, [t]);

  return { busy, message, purchased, purchase, restore, manage };
}
