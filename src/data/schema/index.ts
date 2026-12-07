import { sql, type SQL } from 'drizzle-orm';
import {
  check,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
  type AnySQLiteColumn,
} from 'drizzle-orm/sqlite-core';

import {
  COMPULSION_STATUSES,
  COMPULSION_TYPES,
  DEFAULT_PROACTIVE_NOTIFICATION_DAILY_LIMIT,
  MONITORED_APP_ROLES,
  TRIGGER_KINDS,
} from '@/domain/compulsion';
import { CHECK_IN_ANSWERS, CHECK_IN_SOURCES, DEFAULT_CHECK_IN_MINUTES } from '@/domain/checkIn';
import {
  EMERGENCY_OUTCOMES,
  EMERGENCY_SOURCES,
  INTERRUPTION_RESPONSES,
  MONITORING_ALERT_KINDS,
} from '@/domain/monitoring';
import { ONBOARDING_STEPS } from '@/domain/onboarding';
import { BASELINE_SOURCES } from '@/domain/baseline';
import { MAX_MILESTONE_DAY } from '@/domain/catalog';
import { DAY_FAILURE_REASONS } from '@/domain/streak';
import { EMOTIONS, WEEKDAYS } from '@/domain/triggers';

// Esquema local (spec 01, seção 4.6; doc 02, seção 5). Colunas em inglês e
// snake_case; datas em milissegundos (timestamp_ms). Uma mudança aqui só vale
// depois de `npm run db:generate`, que cria a próxima migração em drizzle/.

/** CHECK de enum: o banco também recusa valores fora da lista, não só o TypeScript. */
function oneOf(column: AnySQLiteColumn, values: readonly string[]): SQL {
  return sql`${column} in (${sql.raw(values.map((value) => `'${value}'`).join(', '))})`;
}

// Da migração 002 em diante, os CHECKs citam a coluna sem o nome da tabela.
// Com `${table.coluna}` o Drizzle escreve "tabela"."coluna", e quando o
// drizzle-kit recria uma tabela (CREATE TABLE `__new_tabela` ...) esse nome
// não existe dentro da tabela nova. Os CHECKs da 001 em tabelas que não mudam
// ficam como estão: mudar o texto deles faria o drizzle-kit recriar essas
// tabelas, e recriar `user_compulsions` apagaria em cascata os filhos.

/** Coluna sem o nome da tabela, para CHECK. */
function column(name: string): SQL {
  return sql.raw(`\`${name}\``);
}

/** Lista SQL de textos: ('a', 'b'). */
function textList(values: readonly (string | number)[]): SQL {
  return sql.raw(`(${values.map((value) => `'${value}'`).join(', ')})`);
}

/** Chave de dia AAAA-MM-DD; a data em si é validada no domínio (fromDayKey). */
function isDayKey(name: string): SQL {
  return sql`${column(name)} glob '[0-9][0-9][0-9][0-9]-[0-1][0-9]-[0-3][0-9]'`;
}

/** `HH:MM-HH:MM` com horas de 00 a 23 e início diferente do fim (timeRange.ts). */
function isTimeRange(name: string): SQL {
  const value = column(name);
  return sql`(${value} glob '[0-2][0-9]:[0-5][0-9]-[0-2][0-9]:[0-5][0-9]' and substr(${value}, 1, 2) <= '23' and substr(${value}, 7, 2) <= '23' and substr(${value}, 1, 5) <> substr(${value}, 7, 5))`;
}

/** Configurações do app: uma linha só (id = 1). Entidade Configuracoes. */
export const settings = sqliteTable(
  'settings',
  {
    id: integer('id').primaryKey(),
    onboardingCompleted: integer('onboarding_completed', { mode: 'boolean' })
      .notNull()
      .default(false),
    /** Nulo até a confirmação de idade no onboarding (Fase 3). */
    ageConfirmedAt: integer('age_confirmed_at', { mode: 'timestamp_ms' }),
    proactiveNotificationDailyLimit: integer('proactive_notification_daily_limit')
      .notNull()
      .default(DEFAULT_PROACTIVE_NOTIFICATION_DAILY_LIMIT),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    /** Etapa em que o onboarding parou; nula antes de começar e depois de concluído. */
    onboardingStep: text('onboarding_step', { enum: ONBOARDING_STEPS }),
    /** Horário do check-in em minutos desde a meia-noite (padrão 21h). */
    checkInMinutes: integer('check_in_minutes').notNull().default(DEFAULT_CHECK_IN_MINUTES),
    /** Já esteve concedida alguma vez: separa permissão perdida de nunca concedida. */
    usageAccessGrantedOnce: integer('usage_access_granted_once', { mode: 'boolean' })
      .notNull()
      .default(false),
    notificationsGrantedOnce: integer('notifications_granted_once', { mode: 'boolean' })
      .notNull()
      .default(false),
    overlayGrantedOnce: integer('overlay_granted_once', { mode: 'boolean' })
      .notNull()
      .default(false),
    /** Quando o aviso "Ative o acompanhamento" do Início foi adiado pela última vez. */
    protectionNoticeDismissedAt: integer('protection_notice_dismissed_at', {
      mode: 'timestamp_ms',
    }),
    /**
     * Último dia (AAAA-MM-DD) em que os alcances de marco foram conferidos
     * (spec 04, 5.3; src/domain/milestones.ts). Nulo antes da primeira vez:
     * marca a primeira abertura da Fase 5. Sem CHECK: só `ALTER TABLE ADD`;
     * a validação fica no repositório.
     */
    milestonesCheckedOn: text('milestones_checked_on'),
    /**
     * Dia (AAAA-MM-DD) da primeira importação do histórico de uso: o começo da
     * janela do ponto de partida de quem começou antes da Fase 5 (spec 04, 5.7).
     * Sem CHECK: só ALTER TABLE ADD.
     */
    usageHistorySince: text('usage_history_since'),
    /**
     * Teste de 7 dias (spec 05, 4.2), guardado só no aparelho: começa no
     * "Começar" do onboarding (ou na primeira abertura da Fase 6, para quem já
     * usava o app) e termina 7 × 24 h depois (src/domain/plan.ts). Nulos antes
     * disso. Migração 0011: só ALTER TABLE ADD, sem CHECK; a validação fica no
     * repositório.
     */
    trialStartedAt: integer('trial_started_at', { mode: 'timestamp_ms' }),
    trialEndsAt: integer('trial_ends_at', { mode: 'timestamp_ms' }),
    /** Quando a tela de transição do fim do teste (ou da assinatura) foi vista (spec 05, 5.3). */
    planTransitionSeenAt: integer('plan_transition_seen_at', { mode: 'timestamp_ms' }),
    /**
     * Última vez (no máximo uma gravação por dia) em que o app viu o plano como
     * Premium (spec 05, 5.3): a pausa nunca começa antes do dia seguinte a ela.
     * Migração 0012.
     */
    premiumLastSeenAt: integer('premium_last_seen_at', { mode: 'timestamp_ms' }),
  },
  () => [
    // A tabela é recriada na 002: o CHECK da 001 passa a citar a coluna sem a tabela.
    check('settings_single_row', sql`${column('id')} = 1`),
    check(
      'settings_onboarding_step_valid',
      sql`${column('onboarding_step')} is null or ${column('onboarding_step')} in ${textList(ONBOARDING_STEPS)}`,
    ),
    check('settings_check_in_minutes_valid', sql`${column('check_in_minutes')} between 0 and 1439`),
  ],
);

/** Compulsões escolhidas pelo usuário. Entidade CompulsaoUsuario. */
export const userCompulsions = sqliteTable(
  'user_compulsions',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    type: text('type', { enum: COMPULSION_TYPES }).notNull(),
    status: text('status', { enum: COMPULSION_STATUSES }).notNull().default('active'),
    startedAt: integer('started_at', { mode: 'timestamp_ms' }).notNull(),
    /** Nulo na mecânica de abstinência. */
    dailyLimitMinutes: integer('daily_limit_minutes'),
    /**
     * Abstinência: dias sem recair informados no onboarding ("há N dias"; 0 =
     * começando hoje). O início da streak sai dele no "Começar" (spec 02 v0.2,
     * 4.3). Nulo até a etapa de configuração e na moderação. Sem CHECK: um
     * CHECK novo obrigaria a recriar esta tabela-pai (NOTAS-APP.md, passo 3);
     * a validação fica no domínio e no repositório.
     */
    initialStreakDays: integer('initial_streak_days'),
    /**
     * Aumento do limite pelo Perfil: só vale no dia seguinte (src/domain/dailyLimit.ts).
     * Nulos sem aumento pendente. Sem CHECK, pelo mesmo motivo do campo acima.
     */
    previousDailyLimitMinutes: integer('previous_daily_limit_minutes'),
    dailyLimitRaisedOn: text('daily_limit_raised_on'),
    /**
     * Ponto de partida da moderação (spec 04, 5.7): média diária, em minutos, dos
     * apps escolhidos. Nulo até calcular; calculado uma vez. Sem CHECK, pelo mesmo
     * motivo dos campos acima.
     */
    baselineMinutesPerDay: integer('baseline_minutes_per_day'),
    baselineSource: text('baseline_source', { enum: BASELINE_SOURCES }),
  },
  (table) => [
    uniqueIndex('user_compulsions_type_unique').on(table.type),
    check('user_compulsions_type_valid', oneOf(table.type, COMPULSION_TYPES)),
    check('user_compulsions_status_valid', oneOf(table.status, COMPULSION_STATUSES)),
  ],
);

/** Apps monitorados por compulsão. Entidade AppMonitorado. */
export const monitoredApps = sqliteTable(
  'monitored_apps',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    packageName: text('package_name').notNull(),
    role: text('role', { enum: MONITORED_APP_ROLES }).notNull(),
    /** Só em app de risco: o usuário declarou consumir o conteúdo nele. */
    declaredConsumption: integer('declared_consumption', { mode: 'boolean' }),
  },
  (table) => [
    uniqueIndex('monitored_apps_compulsion_package_unique').on(
      table.compulsionId,
      table.packageName,
    ),
    check('monitored_apps_role_valid', oneOf(table.role, MONITORED_APP_ROLES)),
  ],
);

/** Gatilhos de risco. Entidade Gatilho. */
export const triggers = sqliteTable(
  'triggers',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    /** Nulo = vale para todas as compulsões. */
    compulsionId: integer('compulsion_id').references(() => userCompulsions.id, {
      onDelete: 'cascade',
    }),
    kind: text('kind', { enum: TRIGGER_KINDS }).notNull(),
    /** Formato por `kind` em src/domain/triggers.ts. */
    value: text('value').notNull(),
  },
  () => [
    // A tabela é recriada na 002: o CHECK da 001 passa a citar a coluna sem a tabela.
    check('triggers_kind_valid', sql`${column('kind')} in ${textList(TRIGGER_KINDS)}`),
    check(
      'triggers_value_valid',
      sql`case ${column('kind')} when 'time' then ${isTimeRange('value')} when 'weekday' then ${column('value')} in ${textList(WEEKDAYS)} when 'emotion' then ${column('value')} in ${textList(EMOTIONS)} else 0 end`,
    ),
  ],
);

/** Motivação pessoal escrita pelo usuário. Entidade Motivacao. */
export const motivation = sqliteTable('motivation', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  text: text('text').notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
});

/**
 * Check-in diário da abstinência (spec 02, seção 4.2). Um por compulsão e
 * dia: responder de novo no mesmo dia substitui. Entidade CheckIn.
 */
export const checkIns = sqliteTable(
  'check_ins',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    /** AAAA-MM-DD, de `toDayKey`. */
    dayKey: text('day_key').notNull(),
    answer: text('answer', { enum: CHECK_IN_ANSWERS }).notNull(),
    source: text('source', { enum: CHECK_IN_SOURCES }).notNull().default('app'),
    answeredAt: integer('answered_at', { mode: 'timestamp_ms' }).notNull(),
    /**
     * Resposta que uma recaída registrada depois substituiu (ex.: "sem
     * recaída" de ontem), para o "Desfazer" restaurar. As três são nulas ou
     * preenchidas juntas. Sem CHECK: só `ALTER TABLE ADD` (NOTAS-APP.md,
     * passo 5); a validação fica no repositório.
     */
    previousAnswer: text('previous_answer', { enum: CHECK_IN_ANSWERS }),
    previousSource: text('previous_source', { enum: CHECK_IN_SOURCES }),
    previousAnsweredAt: integer('previous_answered_at', { mode: 'timestamp_ms' }),
  },
  (table) => [
    uniqueIndex('check_ins_compulsion_day_unique').on(table.compulsionId, table.dayKey),
    check('check_ins_day_key_valid', isDayKey('day_key')),
    check('check_ins_answer_valid', sql`${column('answer')} in ${textList(CHECK_IN_ANSWERS)}`),
    check('check_ins_source_valid', sql`${column('source')} in ${textList(CHECK_IN_SOURCES)}`),
  ],
);

/** Recaídas informadas pelo usuário, uma por compulsão e dia. Entidade Recaida. */
export const relapses = sqliteTable(
  'relapses',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    /** Dia da recaída (hoje ou ontem), AAAA-MM-DD. */
    dayKey: text('day_key').notNull(),
    /** Quando foi registrada: decide se ainda pode ser desfeita. */
    recordedAt: integer('recorded_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    uniqueIndex('relapses_compulsion_day_unique').on(table.compulsionId, table.dayKey),
    check('relapses_day_key_valid', isDayKey('day_key')),
  ],
);

/**
 * Estado do dia na moderação: interrupções, "Continuar mesmo assim" e
 * reprovação (doc 01, 6.5.4). Base para a Fase 4. Entidade EstadoDoDia.
 */
export const dayStates = sqliteTable(
  'day_states',
  {
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    dayKey: text('day_key').notNull(),
    interruptions: integer('interruptions').notNull().default(0),
    continues: integer('continues').notNull().default(0),
    failed: integer('failed', { mode: 'boolean' }).notNull().default(false),
    /** Preenchido só em dia reprovado. */
    failedReason: text('failed_reason', { enum: DAY_FAILURE_REASONS }),
  },
  (table) => [
    primaryKey({ columns: [table.compulsionId, table.dayKey] }),
    check('day_states_day_key_valid', isDayKey('day_key')),
    check(
      'day_states_counts_valid',
      sql`${column('interruptions')} >= 0 and ${column('continues')} >= 0`,
    ),
    // 'is not null' explícito: NULL in (...) dá NULL, e o SQLite aceita CHECK que dá NULL.
    check(
      'day_states_failed_reason_valid',
      sql`(${column('failed')} = 0 and ${column('failed_reason')} is null) or (${column('failed')} = 1 and ${column('failed_reason')} is not null and ${column('failed_reason')} in ${textList(DAY_FAILURE_REASONS)})`,
    ),
  ],
);

// Migração 005 (spec 03, seção 5.6): só tabelas novas, sem recriar tabela-pai.

/**
 * Telas de interrupção que de fato apareceram (I-28), importadas dos eventos
 * do nativo. Base das estatísticas da Fase 5. O pacote do app fica só no
 * aparelho (CLAUDE.md, seção 9).
 */
export const interruptionEvents = sqliteTable(
  'interruption_events',
  {
    /** O identificador do evento nativo `interruption_shown`. */
    id: text('id').primaryKey(),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    dayKey: text('day_key').notNull(),
    shownAt: integer('shown_at', { mode: 'timestamp_ms' }).notNull(),
    /** Nulo se a tela foi fechada de outro jeito (ex.: chamada recebida). */
    response: text('response', { enum: INTERRUPTION_RESPONSES }),
    respondedAt: integer('responded_at', { mode: 'timestamp_ms' }),
    appPackage: text('app_package').notNull(),
  },
  () => [
    check('interruption_events_day_key_valid', isDayKey('day_key')),
    check(
      'interruption_events_response_valid',
      sql`${column('response')} is null or ${column('response')} in ${textList(INTERRUPTION_RESPONSES)}`,
    ),
    check(
      'interruption_events_responded_together',
      sql`(${column('response')} is null) = (${column('responded_at')} is null)`,
    ),
  ],
);

/** Sessões do botão de emergência (spec 03, 5.5). Sem texto digitado. */
export const emergencySessions = sqliteTable(
  'emergency_sessions',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    startedAt: integer('started_at', { mode: 'timestamp_ms' }).notNull(),
    /** Nulos enquanto a sessão está aberta. */
    endedAt: integer('ended_at', { mode: 'timestamp_ms' }),
    source: text('source', { enum: EMERGENCY_SOURCES }).notNull(),
    outcome: text('outcome', { enum: EMERGENCY_OUTCOMES }),
  },
  () => [
    check(
      'emergency_sessions_source_valid',
      sql`${column('source')} in ${textList(EMERGENCY_SOURCES)}`,
    ),
    check(
      'emergency_sessions_outcome_valid',
      sql`${column('outcome')} is null or ${column('outcome')} in ${textList(EMERGENCY_OUTCOMES)}`,
    ),
    check(
      'emergency_sessions_ended_together',
      sql`(${column('outcome')} is null) = (${column('ended_at')} is null)`,
    ),
  ],
);

/**
 * Eventos do nativo já importados (spec 03, 4.3): importar duas vezes não
 * duplica, mesmo que o nativo não chegue a apagá-los.
 */
export const importedEvents = sqliteTable('imported_events', {
  eventId: text('event_id').primaryKey(),
  importedAt: integer('imported_at', { mode: 'timestamp_ms' }).notNull(),
});

// Migração 0007 (spec 04, seção 5.9): só tabelas novas, sem recriar tabela-pai.

/**
 * Último catálogo de conteúdo baixado, um por idioma (spec 04, 4.1). Conteúdo
 * público: fica fora de "Apagar meus dados". `fetched_at` é a hora da última
 * consulta que trouxe um catálogo válido, mesmo que ele não fosse mais novo:
 * é ela que espaça as consultas em 24 horas. Sem CHECK no idioma, para um
 * idioma novo não exigir recriar a tabela.
 */
export const contentCatalog = sqliteTable(
  'content_catalog',
  {
    locale: text('locale').primaryKey(),
    formatVersion: integer('format_version').notNull(),
    contentVersion: integer('content_version').notNull(),
    fetchedAt: integer('fetched_at', { mode: 'timestamp_ms' }).notNull(),
    /** O arquivo como veio do servidor; validado de novo a cada leitura. */
    json: text('json').notNull(),
  },
  () => [
    check(
      'content_catalog_versions_valid',
      sql`${column('format_version')} >= 1 and ${column('content_version')} >= 1`,
    ),
  ],
);

// Migração 0008 (spec 04, 5.9; uma migração por passo): só tabela nova e coluna
// nova em `settings`, sem recriar tabela-pai.

/**
 * Alcances de marco (spec 04, 5.3): um por compulsão, marco e sequência (a base
 * da streak). Nunca apagados por quebras nem por "Desfazer": desbloqueado = há
 * ao menos um alcance daquele marco. `celebrated_at` fica nulo até a tela de
 * celebração (ou até o alcance ser marcado como celebrado sem a tela).
 */
export const milestoneReaches = sqliteTable(
  'milestone_reaches',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    milestoneDay: integer('milestone_day').notNull(),
    /** Base da streak (AAAA-MM-DD): o início ou o dia de uma quebra. */
    streakBaseDay: text('streak_base_day').notNull(),
    /** Dia em que a sequência chegou ao marco (AAAA-MM-DD). */
    reachedOn: text('reached_on').notNull(),
    celebratedAt: integer('celebrated_at', { mode: 'timestamp_ms' }),
  },
  (table) => [
    uniqueIndex('milestone_reaches_sequence_unique').on(
      table.compulsionId,
      table.milestoneDay,
      table.streakBaseDay,
    ),
    check(
      'milestone_reaches_day_valid',
      sql`${column('milestone_day')} between 1 and ${sql.raw(String(MAX_MILESTONE_DAY))}`,
    ),
    check('milestone_reaches_base_valid', isDayKey('streak_base_day')),
    check('milestone_reaches_reached_on_valid', isDayKey('reached_on')),
  ],
);

// Migração 0009 (spec 04, 5.9; uma migração por passo): tabelas novas e colunas
// novas em user_compulsions e settings, sem recriar tabela-pai.

/**
 * Uso por dia, hora, compulsão e app (spec 04, 4.4), já sem o tempo diante da
 * tela de interrupção. Só os apps de vídeos curtos (moderação). Importado do
 * nativo de forma idempotente: o total da mesma hora é substituído.
 */
export const appUsageHourly = sqliteTable(
  'app_usage_hourly',
  {
    dayKey: text('day_key').notNull(),
    hour: integer('hour').notNull(),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    appPackage: text('app_package').notNull(),
    seconds: integer('seconds').notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.dayKey, table.hour, table.compulsionId, table.appPackage] }),
    check('app_usage_hourly_day_key_valid', isDayKey('day_key')),
    check('app_usage_hourly_hour_valid', sql`${column('hour')} between 0 and 23`),
    check('app_usage_hourly_seconds_valid', sql`${column('seconds')} between 0 and 3600`),
  ],
);

/**
 * Dias com histórico de uso (spec 04, 5.7): o aparelho tinha dados do dia
 * inteiro, mesmo com uso zero. Só eles entram no ponto de partida e no tempo
 * recuperado.
 */
export const usageHistoryDays = sqliteTable(
  'usage_history_days',
  {
    dayKey: text('day_key').primaryKey(),
    importedAt: integer('imported_at', { mode: 'timestamp_ms' }).notNull(),
  },
  () => [check('usage_history_days_day_key_valid', isDayKey('day_key'))],
);

// Migração 0010 (spec 04, 5.9; uma migração por passo): só tabela nova.

/**
 * Avisos por notificação do monitoramento (spec 04, 5.8 e 5.9), importados dos
 * eventos `limit_reached` do nativo. O histórico começa no passo 7 da Fase 5:
 * os anteriores foram descartados na importação. O pacote do app fica só no
 * aparelho (CLAUDE.md, seção 9) e é nulo no aviso do limite somado da moderação.
 */
export const monitoringAlerts = sqliteTable(
  'monitoring_alerts',
  {
    /** O identificador do evento nativo `limit_reached`. */
    id: text('id').primaryKey(),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    dayKey: text('day_key').notNull(),
    sentAt: integer('sent_at', { mode: 'timestamp_ms' }).notNull(),
    kind: text('kind', { enum: MONITORING_ALERT_KINDS }).notNull(),
    appPackage: text('app_package'),
  },
  () => [
    check('monitoring_alerts_day_key_valid', isDayKey('day_key')),
    check(
      'monitoring_alerts_kind_valid',
      sql`${column('kind')} in ${textList(MONITORING_ALERT_KINDS)}`,
    ),
    // O aviso de app de risco tem o app; o do limite somado, não.
    check(
      'monitoring_alerts_app_valid',
      sql`(${column('kind')} = 'limit' and ${column('app_package')} is null) or (${column('kind')} = 'risk_app' and ${column('app_package')} is not null)`,
    ),
  ],
);

// Migração 0012 (spec 05, 5.10; uma migração por passo): só a tabela nova.

/**
 * Períodos de pausa de uma compulsão (spec 05, 5.3): no gratuito, vídeos
 * curtos ficam pausados e a streak congela. O estado atual continua em
 * `user_compulsions.status`; aqui ficam os períodos, para a streak, os marcos
 * e as estatísticas pularem os dias pausados. Uma só pausa aberta por
 * compulsão.
 */
export const compulsionPauses = sqliteTable(
  'compulsion_pauses',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    compulsionId: integer('compulsion_id')
      .notNull()
      .references(() => userCompulsions.id, { onDelete: 'cascade' }),
    /** Primeiro dia pausado (AAAA-MM-DD): o seguinte ao fim do teste ou da assinatura. */
    startDayKey: text('start_day_key').notNull(),
    /** Dia em que volta a contar (AAAA-MM-DD, exclusivo); nulo na pausa em andamento. */
    endDayKey: text('end_day_key'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    // Uma pausa em andamento por compulsão.
    uniqueIndex('compulsion_pauses_open_unique')
      .on(table.compulsionId)
      .where(sql`${column('end_day_key')} is null`),
    check('compulsion_pauses_start_valid', isDayKey('start_day_key')),
    check(
      'compulsion_pauses_end_valid',
      sql`${column('end_day_key')} is null or ${isDayKey('end_day_key')}`,
    ),
  ],
);
