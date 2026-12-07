# NOTAS-APP — diário técnico do app definitivo

Decisões, problemas, tentativas e comandos do app da Fase 2 em diante. O diário
do protótipo continua em `prototype/NOTAS.md`.

---

## Onde paramos (06/12/2026)

- **Fase 5 concluída** (05/12/2026). Documentos do fechamento e spec 05 integrados (PR #54).
- **Fase 6 (spec 05 v0.2):** leitura e decisões do responsável (05/12), na seção "Fase 6 ·
  Leitura da spec 05".
- **Passo 1** integrado (PR #55). **Passo 2** integrado (PR #56): o responsável aprovou o
  `setIntent` no plugin do `singleTop` e decidiu manter o Block Store (06/12). Pendentes para
  o planejamento: as divergências da spec 05. Seção "Fase 6 · Passo 2".
- **Passo 3** integrado (PR #57), aprovado no S22 pelo responsável (06/12).
- **Passo 4** integrado (PR #58). Seção "Fase 6 · Passo 4".
- **Passo 5 (fim do teste)** integrado (PR #59, 07/12), com o ajuste dos marcos na
  transição; as 7 interpretações aprovadas. Blocos A, B, C e E feitos no S22 (07/12); D
  fica para o passo 8, no emulador. Três pendências da fase registradas (bateria, toque na
  notificação, bloco D). Seção "Fase 6 · Passo 5",
  subseções "Retomada de 07/12" e "Pendências da fase". Pendência (a) investigada em 07/12
  (Freecess da Samsung segura o alarme no gratuito); opções com o responsável.
- **Passo 6 (contas e produtos):** plano aprovado em 07/12, com decisões; começando pelo item
  1 (criar o app no Play Console). Seção "Fase 6 · Passo 6".

**Fase 5 (histórico):**

- **Fase 4 concluída e revisada** (PRs #21 a #33); documentos fechados no planejamento
  (PR #34: doc 01 v0.11, doc 02 v0.9, spec 03 v0.3, relatório 01 v0.5).
- **Fase 5 (spec 04 v0.2):** leitura e decisões integradas (PR #35). Seção "Fase 5 ·
  Leitura da spec 04".
- **Passo 1 (catálogo)** integrado (PR #36). Seção
  "Fase 5 · Passo 1 · Catálogo" (migração: uma por passo, decidido em 22/11).
- **Passo 2 (hospedagem no Cloudflare R2)** integrado (PR #37). Seção "Fase 5 · Passo 2".
- **Passo 3 (marcos e aba Progresso)** integrado (PR #38). Seção "Fase 5 · Passo 3".
- **Passo 4 (vídeos)** integrado (PR #39). Seção "Fase 5 · Passo 4".
- **Passo 5 (notificação de marco no nativo)** integrado (PR #40). Seção "Fase 5 · Passo 5".
- **Passo 6 (histórico de uso, dias anteriores e ponto de partida)** integrado (PR #41). Seção
  "Fase 5 · Passo 6". O responsável aceitou as três decisões: histórico só dos apps de vídeos
  curtos, desconto das telas de interrupção no JS, e a tabela `usage_history_days` mais a
  coluna `settings.usage_history_since`.
- **Passo 7 (aba Estatísticas)** integrado (PR #43). Seção "Fase 5 · Passo 7". Vitórias das
  duas origens (a spec 04, 5.8, será corrigida no fechamento da fase).
- **Passo 8, parte 1 (ferramenta "Simular uma streak" e fluxos Maestro g, h e i)** integrado
  (PR #44). Seção "Fase 5 · Passo 8".
- **Roteiro P1 a P15 aprovado em blocos** (26/11/2026). Seção "Fase 5 · Roteiro aprovado".
- **Bloco A feito em 28/11** (todos os itens ok; duas correções do P13). Resultados na seção
  "Fase 5 · Roteiro aprovado".
- **Bloco B feito** (29/11): marco real de 14 dias no primeiro desbloqueio depois das 9h e P10 ok.
- **Bloco C feito** (30/11): P7b e os dois casos do P9 ok. **Defeito encontrado:** a celebração
  pode abrir antes da importação dos eventos do nativo (seção "Bloco C" nos resultados).
- **Correção da celebração antes da importação** integrada (PR #48); limite de tempo na espera
  integrado (PR #50, branch `fase5/celebracao-tempo-limite`). Seção "Fase 5 · Correção:
  celebração antes da importação".
- **Bloco D feito** (30/11): P1 pela evidência registrada, P3 de verdade no R2 (v2 → v3) e P4
  no servidor falso.
- **Bloco E** (30/11 e 02/12): "Apagar meus dados", P2 e P12 (primeira parte) ok; três fluxos
  Maestro corrigidos e "Ver o marco" abrindo o detalhe na aba Progresso (PR #52). TalkBack ok
  pelo responsável (02/12).
- **Fim do bloco E e bloco F feitos** (04/12, branch `fase5/blocos-e-f`): tempo recuperado
  conferido à mão, fluxo (h) completo, P14 aprovado pelo responsável (com uma correção, feita
  no PR #53) e prévia instalada do zero em modo avião. Seção "Fechamento da Fase 5": critérios
  de aceite com a evidência de cada um.
- PR #53 integrado; fase revisada no chat de planejamento e encerrada em 05/12/2026.
- **Pendências para a Fase 8 (teste fechado):** chamada pela internet (Teams) com a tela de
  interrupção aberta e a medição oficial de bateria num build de loja.

### Para o passo 7 (aba Estatísticas), deixado em 26/11/2026

(Usado no passo 7; fica como referência do que existe para as estatísticas.)

**Branch e migração:** branch própria a partir da `main` (com o PR #41). Migração do passo:
**`0010`** (já existem as `0000` a `0009`). O passo 7 é quem cria a `monitoring_alerts` da
spec 5.9, que ainda não existe.

**O que já existe para usar:**
- **Uso por dia e hora (moderação):** tabela `app_usage_hourly`, já sem o tempo das telas de
  interrupção. Repositório `usageHistory.listByCompulsion(id, fromDayKey?)`.
- **Dias com dados:** `usage_history_days` (`usageHistory.listCoveredDayKeys()`). Um dia com
  dados e sem linhas é dia com **uso zero**; um dia fora da tabela é dia **sem dados**.
- **Hoje:** é reimportado a cada abertura e volta do segundo plano (`useUsageHistorySync`,
  depois da sincronização do monitoramento). As estatísticas leem do banco. A spec diz "hoje
  entra com os números até agora".
- **Funções prontas em `src/features/usage/usageHistorySync.ts`:**
  - `minutesByDay(repositories, compulsionId)`;
  - `evaluateBaseline(repositories, compulsion, now)`, que devolve `ready` ou `pending`
    com `availableFromDayKey` (o "Disponível a partir de <data>").
- **Ponto de partida guardado** em `user_compulsions.baseline_minutes_per_day` e
  `baseline_source` (`before_start` ou `first_week`).
- **Tempo recuperado:** `computeRecovered` em `src/domain/baseline.ts`, pronto e testado,
  ainda sem tela. Devolve o total e os últimos 7 dias completos; conta só os dias completos
  com histórico, sem o dia do início nem o de hoje.
- **Telas de interrupção:** `interruption_events` (`monitoringEvents.listInterruptions(id)`),
  com resposta e horário. "Respeitado" é "Ir para a tela inicial" ou "Emergência";
  "ignorado" é "Continuar mesmo assim" ou "Ignorar o limite por hoje" (5.8).
- **Avisos por notificação dos apps de risco:** os eventos `limit_reached` **ainda são
  descartados na importação** (`src/data/repositories.ts`, `importEvents`). O passo 7 cria
  a `monitoring_alerts` e passa a gravá-los. O histórico dos avisos começa aí (5.8). Na 5.9,
  `app_package` é nulo no aviso de limite da moderação (ver "Leitura da spec 04").
- **Sequências:** `getStreakSegments` em `src/domain/milestones.ts` dá as sequências (base,
  quebra, recomeço) para o "histórico de sequências" (atual, maior, lista).
- **Dias aprovados e reprovados:** `day_states` guarda os reprovados; aprovado = dia já
  terminado e não reprovado, desde o início (decisão da leitura da spec, ponto 8).
- **Emergência e vitórias:** `emergency_sessions` (origem e resultado).
- **Faixas de gatilho:** `triggers` (tipo `time`, `parseTimeRange`), para destacar os
  horários.
- **Filtro por compulsão:** o Progresso usa o parâmetro `compulsion` da rota e chips
  (`src/features/milestones/ProgressScreen.tsx`). A spec pede o mesmo nas Estatísticas, mais
  uma seção geral.
- **Sem acesso ao uso:** `useProtection` e `/permission-status` já existem para o botão
  "ver o que fazer".
- **Gráficos sem biblioteca** (barras com `View`), cada um com descrição em texto para o
  leitor de tela.

**Ferramentas de teste:** já existem na tela de conferência "Disparar marco" (passo 5) e
"Histórico de uso" (passo 6, com "Importar o histórico agora"). "Simular uma streak" (com
"Desfazer a simulação") é do passo 8.

**Fica para o roteiro do fim da fase (seção 7 da spec), com o responsável:**
- **P2:** modo avião e vídeo sem internet.
- **P8:** tela bloqueada com a notificação de marco.
- **Envio automático da notificação de marco às 9h** com o app fechado.
- **P10:** totais por dia e por app contra o "Tempo de uso" do Android, num dia sem telas de
  interrupção.
- **P13:** TalkBack, tema claro e fonte no máximo.
- **P15:** build de prévia, com a reprodução de vídeo na prévia.

**Ponto de partida de B no S22:** pendente "a partir de 03/12/2026". A janela vai de 26/11 a
02/12, depois da primeira importação em 25/11.

**Cuidados práticos (vistos nesta fase):**
- **`adb` travado:** acontece com frequência (AP3). Antes de cada uso, `adb devices` com
  limite de tempo; se travar, encerrar o `adb.exe` e rodar `adb start-server`.
- **Build:** pode cair no AP2 (arquivo preso pelo daemon do Gradle dos testes JUnit). Rodar
  `gradlew --stop` antes do build e, se cair, apagar a pasta citada e tentar de novo.
- **Metro:** um Metro iniciado antes de um build do Gradle para de responder (AP5); reiniciar.
- **Comandos de edição em Bash:** um `node -e` entre aspas duplas ou um heredoc com crases
  quebra (o Bash executa as crases). Para editar arquivos com scripts, gravar o script num
  arquivo e rodar `node arquivo.js`.
- **Testes:** Jest com 1019 testes e limite de 20 s por teste (5.14, resolvido no passo 5).
  JUnit com 13 classes.

### Pendências para o fechamento da Fase 5 (decisões do responsável, 22/11/2026)

1. **Endereço do conteúdo obrigatório na produção (Fase 8):** além de recusar o `r2.dev`, o
   build de produção deve ser **recusado sem endereço** do conteúdo (domínio próprio). Hoje a
   produção sem endereço é aceita, para o `check:manifest` de produção funcionar sem o
   domínio (`resolveContentConfig` no `app.config.ts`).
2. **Vídeos reais da Fase 7 fora do repositório:** só os vídeos de teste (`content/videos/`,
   cerca de 350 KB) ficam no git. Onde guardar os reais é decisão da Fase 7.
3. **Token de publicação vence em torno de 20/02/2027** (90 dias, criado em 22/11/2026):
   criar outro igual no painel ("Workers R2 Storage", Edit, só a conta) e trocar a senha da
   credencial `quedo-content-publish` no Gerenciador de Credenciais do Windows.

### Histórico até 09/11/2026

- **Fase 3 encerrada:** passos 1 a 7 integrados na `main` (PRs #12 a #20).
- **Fase 4 (spec 03 v0.2):** documentos e decisões da leitura da spec
  integrados (PR #21). Seção "Fase 4 · Leitura da spec 03".
- **Passo 1 (base nativa)** integrado (PR #22). Seção "Fase 4 · Passo 1".
- **Passo 2 (configuração e eventos)** integrado (PR #23). Seção "Fase 4 · Passo 2".
- **Passo 3 (regras do momento)** integrado (PR #24). Seção "Fase 4 · Passo 3".
- **Passo 4 (tela de interrupção)** integrado (PR #25). M20 (chamada) pendente para o
  roteiro.
- **Passo 5 (notificações)** integrado (PR #26). Seção "Fase 4 · Passo 5".
- **Passo 6 (emergência)** integrado (PR #27). Seção "Fase 4 · Passo 6".
- **Passo 7 (permissões reais, vigilância e estado)** integrado (PR #28). Seção "Fase 4 ·
  Passo 7". O ajuste do aviso do Início foi em PR próprio, porque o #28 já estava
  integrado (PR #29).
- **Passo 8 (ferramentas, Maestro e roteiro):** **Bloco 0 concluído**, no PR #30 (branch
  `fase4/roteiro`), com CI verde, **aguardando o merge do responsável**. Seção "Fase 4 ·
  Passo 8", com as decisões e o resultado.

### Retomada (atualizada em 22/11/2026): fase pronta para revisão

**Bateria lida em 22/11 às 17:44: ok** (resultado em "Bateria (Bloco 7, último item)",
abaixo). As duas ressalvas foram decididas pelo responsável em 22/11 (tabela de critérios,
abaixo). Próximo passo: revisão da Fase 4 no chat de planejamento (CLAUDE.md, seção 11).

### Retomada anterior (21/11/2026, 18:50): faltava só ler a bateria

**Roteiro concluído, menos a leitura da bateria e a chamada pelo Teams.** PR da parte 2 aberto.

### Sessão de 21/11/2026 (parte 2 do roteiro, branch `fase4/roteiro-parte2`)

**Fila do nativo lida às 14:06, antes de abrir o app:**

- Check-in de 20/11 às 21:59:17, removido à meia-noite; preventiva de 21/11 às 05:15:40.
- A preventiva saiu com o aparelho bloqueado e, às 14:06, estava na barra **completa**, com
  "Emergência" e o horário original (05:15): a troca no desbloqueio funcionou. A aparência
  dela bloqueada só foi vista no teste do M12, abaixo.
- **Recomeço natural (dia de vídeos reprovado em 20/11): saiu às 14:02:52, no segundo
  desbloqueio, não no primeiro.** O `batterystats` mostra o Quedo marcado como inativo
  (`pkginactive`) às 09:38 e o aparelho em economia profunda; o alarme das 9h ficou adiado.
  No primeiro desbloqueio (14:01:34), `restartWaiting` ainda era falso, porque o alarme não
  tinha rodado, e a tela apagou 9 s depois. No segundo (14:02:45), o recomeço saiu em 7 s.
- **Correção:** no desbloqueio (`ACTION_USER_PRESENT`), o serviço agora roda
  `NotificationCenter.onUnlock`, que confere na hora tudo o que já venceu (o mesmo `run`
  do alarme) e troca as neutras. Sem regra nova: o `run` já é testado em JUnit. Repetir o
  cenário no aparelho exige uma quebra com streak, um dia, economia profunda e o desbloqueio
  depois das 9h; fica para observar no uso.

**Lacuna achada no M12 e corrigida:** um aviso que chega com o celular em uso (o de limite)
saía completo e continuava completo depois de bloquear. Agora, quando a tela apaga
(`ACTION_SCREEN_OFF`), o serviço troca pela neutra, em silêncio, as completas que estão na
barra (`Notifier.hideVisible`). O guardado em disco passou a registrar toda notificação
publicada e se está neutra (`PostedNotifications`). JUnit 78; 9 mutações derrubam testes.

**M12 no S22 (21/11): ok.**

- Aviso de limite publicado com o celular em uso; ao apagar a tela, virou "Quedo / Você tem um
  lembrete.", sem botões (lido no S22: `held=true`).
- Check-in (14:40:53) e preventiva da faixa das 15:10 (15:15:39, com a motivação) chegaram
  com o S22 bloqueado e apareceram neutros, sem botões.
- No desbloqueio, os três viraram os completos, com os botões e o horário original, sem tocar
  de novo (confirmado pelo responsável).
- Na primeira tentativa a faixa das 14:40 não foi gravada (faltou "Salvar" nos Gatilhos);
  repetido com a das 15:10.

**Bloco 5 (21/11):**

- **M15: ok.** Acesso ao uso desligado nos Ajustes: notificação "Proteção pausada", aviso
  "Proteção pausada" no Início e "Parado: falta permitir o acesso a dados de uso" na tela de
  permissões; serviço parado.
- **Notificação que chega bloqueada, sem o serviço: comportamento aceito, como o responsável
  esperava.** Preventiva das 15:45 com o S22 bloqueado e sem o acesso ao uso: neutra na tela
  bloqueada, **continuou neutra depois do desbloqueio** (nada percebe o desbloqueio sem o
  serviço; lido no S22: `held=true`) e virou a completa ao abrir o app.
- **Diferença encontrada:** sem o serviço, as notificações que chegam com o celular em uso
  (a "Proteção pausada", o aviso de limite, o check-in respondido depois) ficam completas e
  aparecem completas na tela bloqueada, porque nada as troca quando a tela apaga. Opções
  levadas ao responsável.
- **Serviço parado com o app fechado: ok.** "Parar só o serviço" com a faixa das 17:10 já
  salva e o app fechado na hora (antes, o próprio app religava o serviço ao ficar na tela, e
  a primeira tentativa não parou). No alarme, às 17:15:40, a vigilância mandou "Proteção
  pausada" com o motivo `service_stopped`, junto com a preventiva.
- **Decisão do responsável (21/11, opção 1 de 3): a versão completa de toda notificação do
  Quedo é secreta (`VISIBILITY_SECRET`); na tela bloqueada só aparece a neutra
  (`VISIBILITY_PUBLIC`).** Com o serviço, a completa vira neutra ao apagar a tela; sem ele, a
  completa só some da tela bloqueada e continua na barra depois do desbloqueio. A regra está
  em `NotificationHold.lockScreen`, com JUnit (80 testes) e mutação. **O planejamento
  atualiza a spec 03 (5.4, "versão pública neutra") no fechamento da fase.** As opções
  recusadas: neutra sempre sem o serviço (perde texto e botões até abrir o app) e aceitar.
- **Marcação secreta no S22 (21/11): ok.** Aviso de limite, check-in e preventiva disparados
  pela ferramenta com o celular em uso, depois o S22 bloqueado:
  - **com o serviço:** na tela bloqueada só as neutras; no desbloqueio, as completas, com os
    botões, sem tocar de novo; lido no S22: as completas com `vis=SECRET`;
  - **sem o serviço** (acesso ao uso desligado): na tela bloqueada as três não apareceram; no
    desbloqueio estavam na barra, completas e com os botões (`vis=SECRET`).
  Nenhuma versão completa apareceu na tela bloqueada nos dois casos (responsável).

**Bloco 6 (21/11): M20 no emulador `lab_android16` (API 36, x86_64): ok.**

- O mesmo APK de desenvolvimento (tem as bibliotecas x86_64) instalado no emulador; onboarding
  pelo Maestro (só vídeos curtos, com o YouTube) e a sobreposição concedida pelo responsável.
- Tela de interrupção aberta por "Mostrar a tela de interrupção"; `adb emu gsm call 5551234`
  às 17:42:29. Em 5 s, com o áudio em `MODE_RINGTONE`, a janela da tela de pausa sumiu (4
  janelas do Quedo fora da atividade antes, 0 depois) e o aviso de chamada ficou por cima,
  sem nada cobrindo.
- **Chamada pela internet (Teams no S22): não testada**, por falta de uma segunda pessoa
  para ligar. O código usa o mesmo sinal (`MODE_IN_COMMUNICATION` no modo de áudio).
- Cuidados para o emulador: o Maestro precisou de uma segunda tentativa (erro de
  comunicação), e o menu do dev client fica aberto por cima do app na primeira abertura
  (fechar com "Close").

**Bloco 8 (21/11): prévia ok; produção em andamento.**

- **Build de prévia** (`APP_ENV=preview`, `prebuild --clean` e `assembleRelease`, 13 min):
  pacote `br.com.quedo.app.preview`, não depurável. **`check:manifest` (lista de proibidas e
  de permitidas) passou nos três manifestos mesclados do release.**
- **Ferramentas ausentes:** o Perfil da prévia não tem "Monitoramento (base)" nem
  "Componentes" (responsável). As funções `debug*` do nativo também não fazem nada, porque o
  build não é depurável (`FLAG_DEBUGGABLE`).
- **Tela acesa:** com o tempo de tela do S22 em 30 s, a tela não apagou no minuto da
  respiração nem em mais 1 minuto do cronômetro (responsável).
- **Abertura a frio:** com o processo encerrado, `quedo-preview:///emergency?source=notification`
  abriu direto na emergência (`LaunchState: COLD`, 171 ms).
- O app de prévia foi desinstalado depois do teste, com aviso ao responsável, para não
  pesar na medição de bateria.
- O `adb` travou de novo na instalação do APK da prévia (AP3); reiniciado.

**Bloco 8 (21/11): produção ok.** `APP_ENV=production`, `assembleRelease` (14 min), pacote
`br.com.quedo.app`; `check:manifest` passou nos três manifestos mesclados do release. Não
instalado. Depois, `prebuild --clean` de desenvolvimento: a pasta `android/` voltou a
`br.com.quedo.app.dev`. As ferramentas de teste ausentes foram vistas só na prévia; a
produção usa o mesmo caminho (não depurável e `variant.environment` diferente de
`development`).

**Bateria (Bloco 7, último item): medição começada.** Em 21/11 às 18:43, com o S22 no
cabo, em 81% e o serviço ligado: `dumpsys batterystats --reset`. Antes, com o responsável:
limite de teste desligado, limite de vídeos em 60 a partir de 22/11 (30 em 21/11), só a faixa
das 05:00, check-in às 21:00 e o app de prévia desinstalado. O responsável usa o S22
normalmente no fim de semana, sem abrir o Quedo Dev.

**Para ler a bateria na retomada:** S22 no cabo; `adb shell dumpsys batterystats
br.com.quedo.app.dev` (consumo estimado do app, alarmes, wakelocks e tempo do serviço) e o
resumo geral de `dumpsys batterystats` desde 18:43 de 21/11. Comparar com o protótipo
(0,16% do consumo num dia de uso leve, T6). A medição oficial é da Fase 8.

**Bateria: resultado (lido em 22/11 às 17:44, com o S22 de volta ao cabo).**

- **Janela:** 22h53 fora do cabo (de 21/11, ~18:50, a 22/11, 17:44), economia de energia
  ligada o tempo todo, 35 min de tela (13 vezes), 96,9% em Doze profundo. O aparelho gastou
  673 mAh (81% para 61%). Dia leve, como o T6 do protótipo (29 min de tela).
- **Quedo Dev (UID 10516): 1,73 mAh, 0,26% do consumo do aparelho.** Por dia, ~1,8 mAh, ou
  0,05% da bateria de 3700 mAh. Fora a tela (0,07 mAh, de 1,5 s com o app à frente), 1,66 mAh.
  - Com a tela acesa: 1,09 mAh (a hora em que a verificação importa); com ela apagada:
    0,52 mAh em 22h18.
  - CPU: 47 s na janela (31 s de usuário e 16 s de sistema), ciclo de trabalho de ~0,06%.
  - Wakelocks próprios: só o do alarme (16 ms, duas vezes). Os 667 ms de
    `NotificationManagerService:post` são do sistema publicando as notificações (7 vezes),
    cobrados do app. Sensor: 0,8 s (só com o app aberto); nada do acelerômetro do A9.
- **Comparação com o protótipo (relatório 01, seção 6.1, T6):** 1,09 mAh fora a tela em
  21h59 (0,15% do consumo, 1,2 mAh por dia), com o serviço e a VPN. Agora, sem a VPN e com
  as notificações, os alarmes e as regras do momento, 1,66 mAh fora a tela em 22h53: **cerca
  de 0,5 mAh por dia a mais**, ainda desprezível. **Não piorou de forma relevante.**
- **De onde vem a maior parte, provavelmente:** o build de desenvolvimento, sem o Metro, fica
  tentando reconectar (P8 do protótipo). Contadores por thread do processo (vivo desde 21/11
  às 17:31, então incluem 1h12 antes da medição, com o app em uso): a thread da verificação
  (`quedo-monitoring`) gastou 8,5 s de CPU no total; as duas do `OkHttp Dispatcher`, usadas
  na conexão com o Metro, 39,7 s. A conta só dá teto, porque não separa o antes e o depois
  do reset, mas indica que a verificação em si é a parte menor. Um número limpo exige o build
  de loja (Fase 8).
- **Nenhuma falha:** o serviço em primeiro plano rodou a janela inteira sem recomeçar (uma
  entrada, ainda `running`; `serviceStartedAt` em 21/11 às 17:32); o processo não morreu
  (24h13 de vida). Os dois alarmes rodaram (21h e 5h); a preventiva da faixa das 05:00 saiu
  às 05:15:40, dentro da janela inexata. O check-in de 21/11 já tinha saído às 14:40 (teste
  do M12), por isso o alarme das 21h não mandou outro.
- **Conclusão: aceitável para a sanidade da spec (5.13).**

**Jest no fechamento (22/11):** a primeira execução, logo depois de atualizar a `main` e com o
cache frio, terminou em 64 s com 5 suítes falhando; as duas seguintes, sem mudar nada,
passaram inteiras (784 testes, 17 s). Esta branch só muda documentação. As falhas não foram
capturadas; se voltarem, rodar `npm test -- --runInBand` e registrar quais suítes caem.

## Fase 6 · Leitura da spec 05 (05/12/2026)

Leitura da spec 05 v0.1, do `CLAUDE.md`, da seção 8 do doc 01 e do doc 02 contra o código.
Quinze pontos levados ao responsável; **todas as recomendações aceitas** (05/12). Ele
atualizou a spec para a **v0.2** e corrigiu no `CLAUDE.md` a descrição de `src/subscription/`
(os dois entram no PR do passo 1).

**Inconsistências com o código:**
1. **Compulsão pausada:** o estado `paused` existe desde a Fase 3 e nada o usa. Início,
   Progresso, Estatísticas e a configuração do nativo **escondem** as pausadas, e um teste das
   Estatísticas confere isso. **Decisão:** `paused` é a situação atual; a tabela
   `compulsion_pauses` guarda os períodos que congelam a streak. Progresso e Estatísticas
   mostram "Pausada"; o Início, um card pequeno "Pausada" com os dias guardados da streak e
   "Ver os planos"; o nativo continua sem ela.
2. **Nativo sem saber parar de propósito:** a vigilância manda "Proteção pausada" quando o
   serviço para, e o religar do aparelho sobe o serviço de novo. Na spec v0.2 (4.3), a partir
   do fim do teste sem Premium, o nativo não sobe o serviço (nem depois de religar), não manda
   "Proteção pausada", corta as preventivas e limita os marcos a 7 dias, com vetores
   compartilhados. Aumenta o passo 4 no nativo e no JUnit.
3. **`src/subscription/`:** `CLAUDE.md` e doc 02 diziam "regras de plano". Vale a spec: regras
   em `src/domain/plan.ts`, só a integração em `src/subscription/` (`CLAUDE.md` corrigido; o
   doc 02 fica para o planejamento).

**Decisões (ambiguidades):**
4. Preventivas com no máximo 3 também **no dia do fim**, para a notificação de fim ter vaga.
5. Fim **exatamente 7 × 24 h** depois de concluir o onboarding; sem alarme exato, a
   notificação de fim pode chegar até ~10 min depois.
6. O **dia do fim conta** normalmente; a pausa começa no dia seguinte. Ao assinar, o próprio
   dia já volta a contar.
7. Dias restantes **por dia do calendário**: "7 dias" no dia do onboarding, "Termina hoje" no
   último.
8. Estatísticas do gratuito: sequência atual e maior **de todo o histórico**; check-ins,
   recaídas, emergência e vitórias **dos últimos 7 dias**; sem o cartão dos apps de risco.
9. "Ativar conteúdo adulto" pela transição: "há quantos dias" e check-in; motivação e gatilhos
   opcionais; **sem apps de risco**.
10. Perfil no gratuito: "adicionar vídeos curtos" e "apps de risco" abrem a tela de
    assinatura; gatilhos e motivação continuam editáveis.
11. Development com o **Test Store** por padrão e o **serviço falso** escolhido na tela de
    conferência (Maestro). Chaves públicas do RevenueCat por variante, por variável de
    ambiente.

**Procedimentos e riscos (passos 6 e 7):**
12. O **primeiro AAB é enviado à mão** pelo responsável no Play Console (o envio automático
    não vale para um app sem build); fixa `br.com.quedo.app` para sempre. Conferir na
    documentação no passo 7.
13. **Declarações do Play Console** (serviço em primeiro plano, segurança de dados) podem ser
    exigidas já para o teste interno. Conferir na documentação e levar ao responsável antes de
    preencher.
14. **Período de carência ligado** em cada plano básico (decisão do responsável).
15. A `react-native-purchases` traz `com.android.vending.BILLING`: entra na lista de
    permitidas do `check:manifest` no passo 2 (S14).

## Fase 6 · Passo 6 · Contas e produtos: preparação (07/12/2026)

Branch `fase6/contas-e-produtos`. Plano apresentado e aprovado em 07/12 (decisões abaixo). Documentação lida em 07/12/2026 (Play Console Help, developer.android.com,
RevenueCat):

- **Produtos antes de um build:** a ajuda do Play Console não diz que é preciso um AAB com
  `com.android.vending.BILLING` para criar assinaturas; a documentação do RevenueCat diz que
  "pode ser preciso". Confirmar no próprio Play Console. Se exigir, os produtos ficam para
  depois do primeiro envio ao teste interno (passo 7), uma troca de ordem da spec 05 (seção 6)
  a levar ao planejamento.
- **Testadores de licença:** Configurações → Teste de licença (até 2.000 e-mails). Para
  testar, o app precisa estar publicado em alguma trilha (o Google recomenda o teste interno)
  e os produtos ativos. Cartões de teste "sempre aprova" e "sempre recusa"; renovação de
  teste acelerada (mensal = 5 min, anual = 30 min, até 6 renovações; carência = 5 min).
- **Carência e suspensão de conta:** no plano básico. Por padrão a suspensão vem ligada,
  com 60 dias menos a carência; carência + suspensão precisam somar 30 dias ou mais.
- **Preço:** definido em reais; o Play converte para outros países. Disponibilidade por
  plano básico: dá para deixar só o Brasil (sem marcar "novos países").
- **Conta pessoal nova:** o teste fechado com 12 testadores por 14 dias só é exigido para
  a produção; o teste interno está livre. Apps não publicados têm limite de gasto nas
  compras de teste.
- **Conta de serviço para o RevenueCat:** projeto no Google Cloud com a "Google Play
  Android Developer API" e a "Google Play Developer Reporting API"; chave JSON; convite do
  `client_email` no Play Console (Usuários e permissões) com acesso ao app e quatro
  permissões (ver informações do app, ver dados financeiros, gerenciar pedidos e assinaturas,
  gerenciar presença na loja). O JSON vai só para o painel do RevenueCat. **Pode levar até
  36 h para valer.**
- **Notificações em tempo real (Pub/Sub):** opcionais, "strongly recommended" pelo RevenueCat.
- **RevenueCat:** o app do Play entra no mesmo projeto do Test Store; os direitos de acesso
  são do projeto. Produtos importados precisam ser ligados ao direito `premium` e à oferta.
  Para testar a compra: aparelho real com a conta testadora, app numa trilha, aceite do
  convite de teste e uma só conta Google no aparelho.

### Decisões do responsável (07/12/2026)

1. Planos **só no Brasil** (sem marcar "novos países").
2. **Carência de 7 dias** nos dois planos, com a suspensão de conta no **padrão automático**
   do Google (60 dias menos a carência: 53 dias, 60 no total).
3. **Notificações em tempo real (Pub/Sub):** sim, depois que os itens 1 a 8 estiverem
   funcionando.
4. **Se o Play Console não deixar criar a assinatura antes do primeiro envio**, os itens 6
   (produtos no Play) e 7 (produtos no RevenueCat) ficam para depois do passo 7. Troca de
   ordem da spec 05 (seção 6) **já aprovada**; registrar e seguir.
5. **Chave JSON da conta de serviço:** guardada fora da pasta do projeto e apagada depois
   que o RevenueCat mostrar as credenciais como válidas (o Claude Code orienta).
6. No item 1, avisar na hora que "Gratuito" não pode ser trocado depois.

**Regra da carência e da suspensão (correção pedida pelo responsável e conferência).** O
responsável pediu para registrar que carência e suspensão juntas **não passam de 60 dias**,
e não que precisam somar pelo menos 30. Na releitura de 07/12/2026:
- a ajuda do Play Console ("Understanding subscriptions", answer 12154973) diz, literalmente,
  "The total of account hold and grace period durations must total 30 days or more";
- a mesma ajuda ("Create and manage subscriptions", 140504) e o developer.android.com dizem
  que a suspensão padrão é "60 days minus any grace period duration";
- **não foi achada** nas páginas lidas uma frase de teto de 60 dias para a soma.

Divergência levada ao responsável. Para a decisão 2 não muda nada: 7 + 53 = 60 dias atende
às duas leituras.

**Duas correções do que estava nas notas, pela documentação atual:**
- **O nome do pacote é pedido no formulário "Criar app"** (answer 9859152: "Enter a package
  name"; "Package names can't be deleted or re-used"). Ou seja, `br.com.quedo.app` fica
  fixado **já na criação do app** (item 1), e não só no primeiro envio do AAB, como dizia o
  ponto 12 da "Leitura da spec 05".
- **Gratuito não vira pago** (answer 6334373: "Once your app has been offered for free, the
  app can't be changed to paid"; para cobrar, seria preciso outro app com outro pacote). As
  assinaturas são compras dentro de um app gratuito, então "Gratuito" é a escolha certa.

## Fase 6 · Passo 5 · Fim do teste (06/12/2026)

Branch `fase6/fim-do-teste`. Spec 05, 5.2 (aviso da véspera), 5.3 (fim, transição, pausa,
"ativar conteúdo adulto"), 5.4 (retomar ao assinar), 5.10 (`compulsion_pauses`) e 5.12
(ferramentas).

### O que entrou

- **Migração 0012** (`compulsion_pauses`): id, compulsão (cascata), primeiro dia pausado,
  dia em que volta a contar (exclusivo; nulo na pausa em andamento), criação. Índice único
  parcial: no máximo uma pausa aberta por compulsão. O estado atual continua em
  `user_compulsions.status`. A mesma migração acrescenta
  `settings.premium_last_seen_at`: a última vez em que o app viu o Premium, gravada no
  máximo uma vez por dia (interpretação 1).
- **Domínio** (`src/domain/pause.ts`, `streak.ts`, `milestones.ts`, `statistics.ts`,
  `plan.ts`): a streak congela (não cresce nem quebra), os marcos chegam N dias contados
  depois da base, e as estatísticas não contam os dias pausados como aprovados nem
  reprovados. `getPlanEndedAt`, `needsPlanTransition` e `getPauseChanges`.
- **Ao abrir** (`src/features/plan/planOnOpen.ts`): roda na conferência das abas
  (`useMilestoneCelebrations`), antes dos marcos. Pausa no gratuito, retoma no teste e no
  Premium e abre `/transition` uma vez a cada fim; a celebração fica para a volta às abas.
  A conferência também acorda no instante do fim do teste se o app estiver aberto.
- **Telas:** tela de transição; card "Pausada" no Início, com os dias guardados e "Ver os
  planos"; "Pausada" no Progresso, nas Estatísticas e em Perfil → O que você quer mudar.
- **"Ativar conteúdo adulto"** (só aparece na transição de quem não tinha conteúdo adulto):
  abre a tela de adicionar do Perfil. No gratuito, ela fica sem os apps de risco, só com
  "há quantos dias" e o check-in, e ganha atalhos opcionais para a motivação e os
  gatilhos.
- **RevenueCat:** uma assinatura terminada devolve o vencimento passado
  (`entitlements.all`), que marca o fim.
- **Nativo:** `TrialWarning` (na véspera do fim, às 9h ou no primeiro desbloqueio depois, como
  o recomeço) e `TrialEnded` (no instante do fim, uma vez por `trialEndsAt`, até 24 h depois).
  Os dois contam no limite de 6. Os textos vão em `texts.notifications.trialWarning` e
  `trialEnded`; sem eles (uma configuração anterior), nada sai. Os eventos
  `notification_sent` saem com `trial_warning` e `trial_ended`.
- **Ferramentas (development):** "Encurtar o teste: termina amanhã, nesta hora" (hoje vira
  a véspera) e "Disparar aviso do fim do teste" e "Disparar fim do teste" na seção de
  notificações.
- **O fim do teste sai pelo serviço** (correção de 07/12, achada no bloco B). O serviço
  de monitoramento é quem percebe o fim e para; agora ele chama `NotificationCenter.run`
  antes do `stopSelf` (`MonitoringService.checkOnce`), e a notificação de fim sai na
  hora. O alarme do fim continua como reserva, para quando o serviço não está rodando
  (por exemplo, sem o acesso ao uso): sai em até 10 min ou, se o sistema o retiver, no
  próximo despertar do app, dentro da janela de 24 h.

### Interpretações (aprovadas pelo responsável na revisão do PR #59, 07/12/2026)

1. **Quando o plano terminou:** o fim mais recente entre o do teste e o vencimento informado
   pelo RevenueCat. A pausa começa no dia seguinte a esse fim.
   **Assinatura paga sem data** (decisão do responsável, 07/12/2026). O serviço pode não
   informar o vencimento (o serviço falso não informa) ou informar um anterior à última vez
   em que o app viu o Premium. Nesses casos, a pausa começa no dia seguinte ao último dia
   visto como Premium ou no dia em que o app percebeu o fim, o que vier depois. Antes, valia
   o fim do teste, e isso congelaria de uma vez meses de dias que já contaram. Em nenhum
   caso a pausa começa antes do dia seguinte ao último dia visto como Premium.
2. **Só pausa com uma resposta do serviço de assinatura, e qualquer resposta conta**: a
   da hora, a guardada no aparelho pelo RevenueCat e a de antes de uma consulta que falhou
   (`stale`). Só "nunca respondeu neste processo" não pausa. Assim, um assinante sem
   internet e sem nada guardado não parece gratuito. Retomar vale sempre.
   O código do SDK do RevenueCat (`CacheFetchPolicy.kt`, `purchases-android`, lido em
   07/12/2026) diz que o padrão é `CACHED_OR_FETCHED`, que devolve o cache "even if
   stale" e busca o atual em segundo plano. Sem internet, `getCustomerInfo` responde do
   cache. A primeira versão deste passo não contava a resposta `stale`; mudou em
   07/12/2026 a pedido do responsável.
3. **Transição "uma vez a cada fim":** aparece se `plan_transition_seen_at` for anterior ao
   último fim. Conta como vista ao abrir, então voltar pelo sistema também vale.
4. **Contagem congelada:** a streak mostra os dias terminados desde a base, menos os
   pausados (de `[base, hoje)`). Hoje não entra: ainda não terminou. Assim, o dia do fim
   entra já no primeiro dia pausado. Exemplo: o teste termina em 12/12 com 11 dias, e a
   pausa mostra 12 dias até assinar. Ao assinar, hoje já conta.
5. **Nativo depois da pausa:** recebe uma "base de calendário" andada pelos dias pausados.
   Assim, hoje − base dá a streak congelada, sem mudar as regras do nativo.
6. **Notificação de fim:** sai no instante do fim, pelo serviço de monitoramento que
   percebe o fim e para (correção de 07/12). O alarme do fim fica como reserva, e o app
   também pode enviá-la ao religar, até 24 h depois. Passado isso, a tela de transição
   basta.
7. **"Ativar conteúdo adulto":** motivação e gatilhos são do app inteiro, não de cada
   compulsão, e já existem desde o onboarding. Por isso entram como atalhos opcionais na
   tela de adicionar, e não como etapas novas.

### Revisão do responsável (PR #59, 07/12/2026)

- PR aprovado, com um ajuste antes do merge, no mesmo PR: na tela de transição, o item
  "Os marcos e vídeos até 7 dias" de "O que continua" **só aparece para quem tem conteúdo
  adulto**. Quem só tinha vídeos curtos está com eles pausados e não tem outra contagem.
  Coberto em `__tests__/trialEnd.test.tsx` (com e sem conteúdo adulto); a mutação que
  mostra o item para todos derruba o teste.
- **As 7 interpretações abaixo foram aprovadas.**

### Economia de energia segura o alarme (S22, 07/12/2026)

Com a economia de energia ligada (`settings get global low_power` = 1; `dumpsys alarm`:
"Force all apps standby: true"), o Android segura os alarmes dos apps em segundo plano até
o app voltar à tela ou a economia ser desligada. No `dumpsys alarm`, o alarme do fim
aparecia com `policyWhenElapsed: ... battery_saver=+364d` (adiado indefinidamente),
assim como o de outros apps (WhatsApp). O serviço em primeiro plano continua rodando e
parou na hora, mas a notificação de fim dependia só do alarme e não saiu em 12 min. Daí a
correção acima. A economia de energia é configuração do responsável: não foi mudada.
Também afeta o check-in, o recomeço e as preventivas com o serviço parado, que dependem
do alarme. Isso não é novo e fica para a avaliação de confiabilidade.

### No S22 (07/12/2026, development pelo Metro; economia de energia ligada)

Antes: o banco tinha 12 migrações e nenhuma `compulsion_pauses`, ou seja, a 0012 antiga
nunca rodou. A 0012 regerada (com `premium_last_seen_at`) aplicou: 13 migrações, a
tabela, o índice e a coluna.

**Bloco A · aviso da véspera (completo):**

| Conferência | Resultado |
|---|---|
| "Termina amanhã, nesta hora" às 11:42; já passava das 9h | ✅ aviso na hora: notificação 1014, "Período de teste" / "Seu período de teste termina amanhã." |
| Conta no limite de 6 | ✅ `proactiveSent: 1`, `trialWarningSent: true` |
| Evento | ✅ `notification_sent`, `kind: trial_warning` |
| "Disparar fim do teste" e "Disparar aviso do fim do teste" | ✅ notificações 1015 e 1014 |
| No máximo 3 preventivas | ⚠️ não visível: o app não tem horários de preventiva configurados. Coberto pelos vetores do JUnit |

**Preparação do bloco B (aprovada pelo responsável):**
- Vídeos curtos e redes sociais adicionados pelo Perfil, ainda no teste: Instagram, Kwai,
  TikTok e YouTube, com limite de 60 min.
- "Simular uma streak" nos vídeos curtos com **6 dias**. A ferramenta só oferece 1, 3, 6,
  7, 14 ou 30; 5 não existe, então foi usado o mais próximo, abaixo do marco de 7.
  Simulação ativa desde 07/12/2026, 11:49.

**Bloco B · fim com o app fechado (em parte):**

| Conferência | Resultado |
|---|---|
| Fim às 11:52:43 com o app em segundo plano e a tela apagada: serviço | ✅ parou; sem "Proteção pausada" |
| Notificação de fim (primeira versão) | ❌ não saiu em 12 min: alarme retido pela economia de energia. Corrigido (acima); saiu às 12:07:29, ao reinstalar o build, pela janela de 24 h |
| Tela de transição ao abrir | ✅ todos os textos; "Ver os planos" e "Continuar no gratuito"; sem "Ativar conteúdo adulto" (tem conteúdo adulto) |
| Pausa no banco (cópia só de leitura) | ✅ vídeos curtos `paused`, pausa a partir de 2026-12-08 (o dia do fim conta) |
| Início | ✅ card "Pausada", "6 dias guardados", "Ver os planos" |
| Progresso e Estatísticas | ✅ "Pausada" com 6 dias; "Pausada: a contagem fica guardada…" |
| Nativo no gratuito | ✅ serviço parado, sem a notificação permanente, só conteúdo adulto na configuração |
| Voltar ao teste ("termina em 2 minutos", 12:12:38) | ✅ vídeos curtos voltaram ativos, com 6 dias; serviço ligado |
| **Correção:** fim às 12:14:38, app em segundo plano, tela apagada, economia ligada | ✅ notificação de fim às 12:14:43,8, enviada pelo serviço; evento `trial_ended`; serviço parado; sem "Proteção pausada" |

Observações:
- Tocar na notificação no app de desenvolvimento abre uma tela branca, porque não
  reconecta ao Metro. Foi preciso abrir pelo endereço do Metro. No app publicado, abre
  normalmente.
- `premium_last_seen_at` ficou em 07/12, 11:40:52. Na primeira abertura, o RevenueCat
  respondeu do cache velho de um Premium do Test Store (passo 4) ainda ativo; depois
  atualizou para inativo. É o `CACHED_OR_FETCHED` funcionando como documentado. Com a
  regra nova, a pausa continua começando em 08/12.
- "Não cresce nem zera durante a pausa" precisa de dias de calendário. No S22 só deu para
  ver que fica em 6 no mesmo dia; a regra está coberta pelos testes do domínio e de
  rotas.

### Retomada de 07/12/2026 (12:30 a 12:45, development pelo Metro; economia de energia ligada)

**Conferência 1 · a notificação de fim nunca sai duas vezes e conta uma vez só no limite de 6.**

- No código: o serviço (`MonitoringService.checkOnce`, antes do `stopSelf`) e o alarme de
  reserva chamam o mesmo `NotificationCenter.run`, que é `@Synchronized` no mesmo processo
  (o serviço não tem `android:process`). Cada passada lê o estado gravado, confere, marca e
  grava dentro do mesmo bloqueio. `TrialEnded` só vence com `trialEndNotifiedFor !=
  trialEndsAt`; `markSent` grava o `trialEndsAt` e soma 1 em `proactiveSent`. A marca não
  zera na troca de dia, e a janela de 24 h acaba com ela.
- Teste novo: `NotificationPlanTest.trialEndedGoesOutOnceAcrossServiceAndAlarm`. Simula as
  passadas do serviço e do alarme (duas no mesmo minuto, o alarme de janela, o da economia
  profunda e três no dia seguinte, dentro das 24 h), com o estado passando pelo JSON
  gravado, sem nada enviado antes e com 5 enviadas antes. Sai uma vez só; a vaga conta uma
  vez (1 e 6) e não conta no dia seguinte. JUnit: 11 testes no `NotificationPlanTest`.
- Mutações, uma por vez e desfeitas:
  - zerar `trialEndNotifiedFor` na troca de dia: 3 testes caem, o novo com "expected 0 but
    was 1" (o fim sai de novo no dia seguinte);
  - não gravar `trialEndNotifiedFor` no JSON: 3 testes caem, o novo com "com 0 enviadas
    antes: expected 1 but was 2" (duas passadas no mesmo minuto). Na primeira versão do
    teste, só com 5 enviadas antes, o limite de 6 escondia a repetição no mesmo dia; por
    isso o teste cobre os dois casos.
- No S22: desde o fim das 12:14:38, a fila tem um só `trial_ended` (12:14:43), o estado
  guarda `trialEndNotifiedFor` desse fim e o dia conta 3 vagas: o aviso da véspera e uma
  notificação para cada um dos dois fins do dia.

**Conferência 2 · data de expiração paga.** Já estava aplicada (`getPlanEnd` em
`src/domain/plan.ts`, interpretação 1), com os testes "assinou, usou meses e cancelou sem
data informada" no domínio (`plan.test.ts`) e ao abrir (`planOnOpen.test.ts`). Mutações,
uma por vez e desfeitas: desligar o caso "sem data" (volta a valer o fim do teste) e ignorar
o dia em que o app percebeu o fim; cada uma derruba 3 testes. Sem mutação: 39 de 39.

**Bloco B · fim (concluído):**

| Conferência | Resultado |
|---|---|
| App aberto pelo Metro: tela de transição de novo, para o novo fim | ✅ todos os textos, "Ver os planos" e "Continuar no gratuito"; vista às 12:36:09 |
| Pausa no banco (cópia só de leitura) | ✅ vídeos curtos `paused`; pausa aberta a partir de 2026-12-08; a do primeiro fim ficou fechada |
| Início | ✅ cartão "Pausada", "6 dias guardados", texto do Premium e "Ver os planos"; conteúdo adulto com 6 dias |
| Progresso (vídeos curtos) | ✅ "Pausada", "A contagem fica guardada…", 6 dias, próximo marco 7 |
| Estatísticas (vídeos curtos) | ✅ "Pausada: a contagem fica guardada…"; aviso do gratuito no topo |
| Nativo no gratuito | ✅ serviço parado; configuração só com conteúdo adulto, `premium: false` |

**Bloco C · assinar e retomar:**

| Conferência | Resultado |
|---|---|
| "Ver os planos" pelo cartão "Pausada" → "Assinar o plano anual" | ✅ diálogo da Test Store ("test purchase", US$ 129,90, P1Y); "Test valid purchase" → "Pronto, o Premium está ativo" |
| Vídeos curtos de volta no mesmo dia | ✅ `active`; a pausa fechou com o dia de volta em 2026-12-07 (hoje já conta) |
| Início | ✅ vídeos curtos com "0 min de 60 hoje" e 6 dias |
| Nativo | ✅ serviço ligado; configuração com `short_videos` e `premium: true` |
| Perfil → Assinatura | ✅ "Premium", "Renova em 7 de dezembro de 2026" |

**Bloco E · desfazer:**

| Passo | Resultado |
|---|---|
| 1. Cancelar o Premium de teste | ⏳ a Test Store não tem cancelar no app. A compra anual renova sozinha a cada 1 hora, até 5 vezes (documentação do RevenueCat, "Test Store", lida em 07/12/2026): comprada às 12:38:42, vence por volta das 17:38. Antes disso, só apagando o cliente de teste no painel do RevenueCat |
| 2. "Desfazer a simulação" | ✅ "início, quebras e alcances voltaram ao que eram" |
| 3. "Remover" os vídeos curtos | ✅ confirmado no diálogo; "Não acompanhado" |
| 4. "Voltar ao teste original" | ✅ "Teste de 7 dias: termina em 12/12/2026, 18:32:42"; nativo com o mesmo `trialEndsAt` |
| 5. Só conteúdo adulto, com a sequência e o histórico de antes | ✅ Início só com conteúdo adulto, 6 dias, próximo marco 7; banco com uma compulsão (início 01/12) e nenhuma pausa; emergência com as mesmas 6 vezes nas Estatísticas |

Observação: a Test Store usa durações aceleradas (anual = 1 hora, mensal = 5 minutos) e
renova até 5 vezes. A compra de 06/12 também venceu sozinha.

### Pendências da fase (registradas em 07/12/2026, sem resolver agora)

a) **Economia de energia e alarmes** (investigada em 07/12: seção abaixo). O Android segurou o alarme do fim do teste (seção
   "Economia de energia segura o alarme"). No gratuito o serviço fica parado, e o check-in
   depende só do alarme. Investigar qual tipo de alarme cada notificação usa (hoje,
   `NotificationCenter.scheduleAlarms`: `setAndAllowWhileIdle` e `setWindow`, os dois
   `RTC_WAKEUP` e inexatos, para todas) e se o check-in sai com a economia de energia ligada.
   Levar o resultado e as opções ao responsável **antes de mudar qualquer coisa**.
b) **Toque na notificação no app de desenvolvimento abre uma tela branca** (não reconecta ao
   Metro). Provar num **APK de prévia** que, no app publicado, o toque abre a tela certa, com
   o app fechado e com o app em segundo plano. **Até lá, não afirmar que funciona.**
c) **Bloco D ("Ativar conteúdo adulto")**: no **emulador, no passo 8, com uma instalação
   limpa** (decisão do responsável, 07/12/2026). Fora do S22, porque exigiria remover o
   conteúdo adulto do app de desenvolvimento e apagar o histórico dele. Até lá, o teste de
   rotas `trialEnd.test.tsx` cobre o fluxo.

### Pendência (a): investigação da economia de energia (07/12/2026, sem mudar nada)

**Alarmes no código.** Todas as notificações agendadas (check-in, recomeço, marco,
preventivas, aviso da véspera, fim do teste, "Proteção pausada" da vigilância e a virada
da meia-noite) usam **o mesmo par de alarmes inexatos** para o próximo despertar
(`NotificationCenter.scheduleAlarms`), os dois `RTC_WAKEUP`:
- `setAndAllowWhileIdle` (no `dumpsys alarm`, `flags=0x20`, "allow while idle compat");
- `setWindow` com janela de 10 min (`flags=0x0`).

Também acordam a central: religar o aparelho, a troca de hora ou fuso e a atualização do
app (`BootReceiver`); o serviço, a cada verificação e no desbloqueio; e a abertura do app
(`onConfigured`). O aviso de limite sai do serviço, sem alarme. Não há `setExact*`,
`setAlarmClock`, WorkManager nem JobScheduler, e o manifesto não declara
`SCHEDULE_EXACT_ALARM` nem `USE_EXACT_ALARM`.

**Quando o serviço não roda, o check-in depende só do alarme:** no gratuito (spec 05, 4.3)
e também no teste ou no Premium **sem regra de uso** (por exemplo, só conteúdo adulto sem
apps de risco, como o development do S22 hoje): `applyServiceState` só liga o serviço com
`usageAccess` necessário.

**Documentação oficial (lida em 07/12/2026):**
- `set`/`setWindow`/`setExact`: sem garantia com a economia de energia ou o Doze;
  `setExactAndAllowWhileIdle` e `setAlarmClock` são entregues "even if battery-saving
  measures are in effect" (setAlarmClock: o sistema sai do modo de baixo consumo).
- Doze: os `*AllowWhileIdle`, no máximo um a cada 9 min por app.
- Alarmes exatos: `SCHEDULE_EXACT_ALARM` é concedida pelo usuário ("Alarmes e lembretes") e
  não vem concedida em instalações novas de apps com alvo Android 13+; `USE_EXACT_ALARM` vem
  concedida, mas a política do Google Play a restringe (pela leitura, a apps de alarme,
  temporizador e calendário; conferir o texto integral antes de decidir).
- Isenção de otimização de bateria: o Google Play proíbe pedir a isenção direta, salvo
  quando a função principal do app quebra; abrir a tela de configurações
  (`ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS`) é permitido.
- A documentação não fala do **Freecess** (congelamento de apps da Samsung), que é o que
  segurou o alarme no teste abaixo.

**Teste no S22 (no cabo, economia de energia ligada, app no gratuito, serviço parado):**
1. Serviço falso, "Encurtar o teste: termina em 2 minutos" (fim às 13:21:42; transição sem o
   item dos vídeos curtos, porque só há conteúdo adulto) e check-in às 13:40. Nativo:
   `premium: false`, `checkInMinutes: 820`, serviço parado, próximo despertar 13:40:00.
2. App em segundo plano e tela apagada às 13:25. Um registro a cada minuto até 14:00
   (`dumpsys alarm`, eventos), sem tocar no app.
3. **`setWindow`:** a partir das 13:27, `battery_saver=+364d…` (adiado sem prazo pela
   economia de energia).
4. **`setAndAllowWhileIdle`:** sem adiamento pela economia (`battery_saver` negativo), mas o
   processo, em cache sem o serviço, foi **congelado pelo Freecess às 13:28:40**
   (`FreecessController: FZ : br.com.quedo.app.dev … reason: LEV [cached`). Às 13:51:04,
   no fim da janela: `AlarmManager: Deferring alarm … br.com.quedo.app.dev due to
   freecess`. Não foi entregue nem removido.
5. **O check-in não saiu às 13:40**, nem até 13:56 (`checkInSent: false`, notificação 1011
   ausente).
6. Abrindo o app às 13:56:19: `UFZ … reason: activity`, "Sending alarms blocked by
   MARsFreecess for uid 10652", o broadcast do alarme chegou e o **check-in saiu às 13:56,
   16 min atrasado e só porque o app foi aberto**.

**Revisão do que foi visto no bloco B:** o alarme do fim do teste de 11:52 também foi
retido pelo Freecess (logcat: "Deferring alarm … due to freecess" às 11:54:13, "Sending
alarms blocked by MARsFreecess" às 12:07:27, na reinstalação), além da economia de energia
sobre o `setWindow`. A correção do serviço (notificação de fim pelo serviço) continua
valendo, porque o serviço estava rodando no instante do fim.

**Limitações:** foi no cabo (sem Doze, só a economia de energia e o Freecess); um só
aparelho (Samsung, One UI 8); build de desenvolvimento. **Não testado:** a economia
desligada (configuração do responsável, não mudada), o app com bateria "Sem restrições" e
os tipos `setExactAndAllowWhileIdle` e `setAlarmClock` diante do Freecess.

**Opções levadas ao responsável (07/12/2026), nenhuma aplicada; decisão pendente:**
1. **Experimentos sem código (recomendado primeiro):** repetir o teste (a) com a economia
   de energia desligada, para separar o efeito do Freecess; (b) com a bateria do app em
   "Sem restrições" (Configurações → Apps → Quedo Dev → Bateria). Precisa das mãos do
   responsável nos ajustes.
2. **Atalho para "Sem restrições" no app:** um item nas Permissões que abre os ajustes de
   bateria do app (permitido pela política; o pedido direto de isenção não é). Útil só se o
   experimento 1b mostrar que resolve.
3. **Alarme exato para o check-in e as notificações do dia** (`setExactAndAllowWhileIdle`
   com `SCHEDULE_EXACT_ALARM`, concedida pelo usuário em "Alarmes e lembretes", e o par atual
   como reserva sem a permissão). Permissão nova no manifesto e no `check:manifest`, mais uma
   etapa de permissão. Efeito diante do Freecess desconhecido: testar antes.
4. **`setAlarmClock` para o check-in:** a garantia mais forte da documentação, mas mostra o
   ícone de alarme e o "próximo alarme" na barra e na tela bloqueada (discrição) e, pelo que
   se sabe, também exige a permissão de alarme exato (conferir).
5. **Não recomendadas:** `USE_EXACT_ALARM` (a política parece restringir a apps de alarme e
   calendário) e um serviço em primeiro plano no gratuito (contraria a spec 05, 4.3, e a
   política de serviços em primeiro plano).

**Roteiro dos testes sem código (aprovado pelo responsável em 07/12/2026; fazer quando ele
tiver as mãos livres):**
- Ponto de partida lido em 07/12: economia de energia **ligada** (`low_power` = 1); bateria
  do Quedo Dev em **"Otimizado"** (fora da lista de isenção do `deviceidle`, sem restrição de
  segundo plano). É o estado a restaurar no fim.
- Preparação pelas ferramentas do app: serviço falso e "Encurtar o teste: termina em 2
  minutos" (gratuito, serviço parado), e o check-in marcado para 20 a 30 minutos depois.
- **Teste 1:** economia **desligada**, bateria do app em **"Otimizado"** (o caso da maioria).
- **Teste 2:** economia **ligada**, bateria do app em **"Sem restrições"**.
- Nos dois, **fora do cabo**: o responsável tira o cabo e deixa o S22 bloqueado até uns 10
  min depois do horário do check-in; depois reconecta, **sem abrir o app**, e o Claude Code
  lê a notificação (hora de publicação), a fila de eventos, o estado do nativo, o
  `dumpsys alarm` e o logcat (Freecess).
- No fim: economia ligada, bateria em "Otimizado", teste original, check-in às 21h e Test
  Store, conferidos pelo `adb`.

### Estado do S22 no fim de 07/12/2026

- Só conteúdo adulto, 6 dias, teste original (termina em 12/12, 18:32:42).
- Premium de teste da Test Store ainda ativo até vencer (por volta das 17:38). Conferir
  depois em Perfil → Assinatura que voltou a "Teste do Premium".
- Economia de energia ligada (configuração do responsável). Metro ligado nesta sessão.

### Correção durante o passo

O teste de rotas do card "Pausada" achou um erro de um dia. A primeira versão contava os
dias pausados em `(base, hoje]`, e a streak congelava um dia abaixo: o dia do fim só
entrava ao assinar. Agora a contagem usa o mesmo intervalo dos dias terminados,
`[base, hoje)`. Os testes do domínio tinham registrado o valor errado e foram corrigidos.

### Testes

- Jest: 83 suítes, 1.363 testes. Novos: `pause.test`, `planOnOpen.test`, `trialEnd.test`
  (rotas reais), o vencimento passado no RevenueCat, o repositório das pausas e as
  ferramentas. Testes antigos que esperavam a compulsão pausada escondida foram ajustados à
  spec 05, 5.3.
- JUnit: 10 testes no `NotificationPlanTest`, com 8 cenários novos nos vetores
  `notification-schedule.json`: a véspera com 3 preventivas e o check-in, o acordar
  atrasado, o dia do fim, o religar até 24 h, mais de 24 h, o Premium, a configuração sem
  textos e fora da véspera. Mais os testes do estado antigo e dos textos.
- Mutações, uma por vez e desfeitas: no Kotlin, sem a marca de fim avisado e com o aviso no
  dia do fim, as duas pegas. No JS, sem a guarda do Premium desconhecido, a contagem com
  `>` e a transição sem marcar como vista, as três pegas.

## Fase 6 · Passo 4 · Plano gratuito aplicado (06/12/2026)

Branch `fase6/plano-gratuito`, a partir da `main` com o PR #57.

### O que entrou

- **Nativo (spec 05 v0.2, 4.3), `PlanRules.kt`:**
  - a configuração do JS ganhou `plan` (`premium`, `trialEndsAt`, `freeMilestoneMaxDay`);
  - a partir de `trialEndsAt` sem Premium, com o app fechado:
    - o serviço para e não sobe de novo (nem no `onCreate`, nem ao religar: `lastBootResult`
      `plan_free`);
    - a vigilância não manda "Proteção pausada";
    - as preventivas são cortadas (0 no gratuito; 3 no dia do aviso e no dia do fim, para a
      notificação do teste caber no limite de 6);
    - os marcos ficam limitados a 7 dias;
  - o nativo acorda no instante do fim do teste para aplicar o corte na hora;
  - **assinatura paga nunca termina no nativo**: a renovação pode ter acontecido sem o app
    abrir. Só o JS rebaixa, quando o serviço de assinatura confirma o fim;
  - **compatibilidade:** `VERSION` continua 1. `plan` é opcional: configuração gravada antes
    da Fase 6 tem acesso completo, como antes. Com `plan` presente, ele precisa estar
    completo, senão a configuração é recusada.
- **Regras puras em `src/domain/plan.ts`:** `getNativePlanAccess` (as mesmas do Kotlin) e
  `shortenTrial` (ferramenta de teste). `getMilestoneDay` ganhou o corte `milestoneMaxDay`.
- **Vetores compartilhados entre Jest e JUnit:**
  - `plan-native.json` (novo, 20 casos: Premium, sem plano, dia do aviso, instante do fim,
    depois da meia-noite, virada do ano);
  - `milestone-day.json` (5 casos com `maxDay`);
  - `notification-schedule.json` (8 cenários com `plan`: gratuito sem preventivas, dia do aviso
    com 3, acordar no fim do teste, marco de 7 enviado e de 14 não no gratuito).
- **Sincronização no JS:**
  - `buildUsageRules` não manda regras de moderação nem de apps de risco no gratuito; com isso,
    `getProtectionNeeds` dá `usageAccess` falso, o serviço para e o aviso de proteção só
    trata das notificações (o check-in ainda precisa delas);
  - `PremiumTracker.knownPremiumActive()` espera, uma vez por processo, a primeira resposta do
    serviço de assinatura; `useMonitoringSync` sincroniza de novo quando o Premium muda.
- **Telas:**
  - **Início:** "Teste do Premium: N dias" ("termina hoje" no último dia), que abre Perfil →
    Assinatura;
  - **resumo do onboarding:** aviso dos 7 dias de Premium, do que fica no gratuito e de que
    nada é cobrado;
  - **marcos acima de 7 dias:** detalhe e vídeo com cadeado ("Disponível no Premium" e "Ver os
    planos"); na linha do tempo, "· disponível no Premium";
  - **estatísticas:** janela dos últimos 7 dias, com o aviso;
  - **Perfil:** "Apps de risco" e as compulsões que não cabem no gratuito levam à tela de
    planos.
- **Ferramenta de teste (só development, adiantada do passo 8):** Perfil → "Monitoramento
  (base)" → Assinatura → "Encurtar o teste: termina em 2 minutos". Guarda o teste original
  (`quedo-dev-tools.db`) e "Voltar ao teste original" o devolve. Usa
  `settings.replaceTrial`, que só essa ferramenta chama.

### Interpretações (para o planejamento)

- **Estatísticas no gratuito:**
  - a lista do histórico de sequências fica escondida;
  - as sequências atual e maior contam todo o histórico (são a streak, que o gratuito tem);
  - check-ins, recaídas, botão de emergência e vitórias contam só os últimos 7 dias;
  - as estatísticas da moderação ficam como estão, porque o passo 5 pausa os vídeos curtos.
- **Ficam para o passo 5:** a pausa dos vídeos curtos, a tela de transição, as notificações do
  teste, o filtro por tipo de compulsão no nativo e a tela de adicionar compulsão no gratuito.

### Testes

- **Jest:** 1316 (eram 1255), com `__tests__/freePlan.test.tsx` (novo, 18 testes sobre as
  rotas reais) e os vetores.
- **JUnit:** 100, com `PlanRulesTest` (novo) e os vetores.
- **Mutações de controle:**
  - 10 no JS, todas pegas (entre elas, o cadeado do vídeo);
  - 9 no Kotlin, todas compiladas e pegas (entre elas, "sem acordar no fim do teste").
- A primeira verificação completa pegou um teste que faltava atualizar: `src/data/changes.test.ts`
  lista as funções que gravam, e `settings.replaceTrial` entrou nela.

### No S22 (06/12, 19:28 a 20:10, development pelo Metro, build novo)

Blocos aprovados pelo responsável antes. Tudo preparado e desfeito pelas ferramentas do app;
pelo `adb`, só leitura.

- **A · Preparação:**
  - o Premium de teste do Test Store ainda estava ativo, renovando. Passei para o serviço falso,
    sem compra: "teste de 7 dias", Premium inativo;
  - o Início mostrou "Teste do Premium: 6 dias" (o teste termina em 12/12);
  - o serviço estava desligado antes do roteiro: os dados do aparelho têm só "Conteúdo adulto",
    sem apps de risco, e sem regras o serviço não roda (comportamento da Fase 4). Para o bloco B,
    marquei um app inofensivo (Afinador) em Perfil → Apps de risco. O serviço subiu, e o
    nativo recebeu `plan` com `premium` false e o fim em 12/12, 18:32:42.
- **B · Fim do teste com o app fechado:**
  - "Encurtar o teste" levou o fim para 19:36:31, e o nativo recebeu o fim novo na hora;
  - fechei o app pelos recentes. O processo continuou pelo serviço em primeiro plano;
  - 19:36:34: a notificação fixa sumiu. 19:36:39: o serviço parou (pela checagem do próprio
    serviço, antes dos alarmes);
  - os alarmes do fim (janela de até 10 minutos) dispararam até 19:38:05, sem "Proteção
    pausada" e sem nenhuma outra notificação;
  - depois, o único alarme do Quedo era o check-in das 21h.
- **C · Religar (S15):**
  - o responsável reiniciou o S22 e desbloqueou, sem abrir o app. Nenhuma notificação do Quedo
    apareceu;
  - pelo `adb`: boot às 20:01:15 com `lastBootResult` `plan_free`; o serviço não subiu (os
    inícios continuaram em 2); nenhuma notificação; o alarme do check-in das 21h reagendado.
- **D · Telas e configuração no gratuito:**
  - **configuração do nativo** (lida pelo `adb`, depois de abrir o app):
    - `plan` com `premium` false e o fim às 19:36:31, ou seja, gratuito;
    - sem regras de apps de risco nem de moderação, e `active` false;
    - check-in às 21h (`checkInMinutes` 1260), com o alarme agendado;
    - marcos: a lista do catálogo continua (1 a 365), e o corte em 7 vem de
      `freeMilestoneMaxDay`;
  - **preventivas:** marquei em Gatilhos uma faixa das 20h30. A configuração passou a ter
    `startMinutes: [1230]`, mas o único alarme continuou o das 21h. Sem o corte, o nativo
    acordaria às 20h30 para a preventiva;
  - **marcos:** a streak do aparelho tem 5 dias, então não dá para ver um marco de 14 dias
    sair. O corte está coberto pelos vetores e pelo JUnit;
  - **Início:** sem os dias do teste e sem aviso de proteção (notificações permitidas);
  - **Progresso:** "Marco de teste A: 14 dias · Ainda não alcançado · disponível no Premium"
    (e o de 30); o detalhe e o vídeo do marco de 14 dias com o cadeado e "Ver os planos";
  - **Estatísticas:** o aviso da janela de 7 dias com "Ver os planos", sequência atual e maior,
    sem o histórico de sequências e sem o cartão de apps de risco;
  - **Perfil:**
    - "Apps de risco · Disponível no Premium", que abre a tela de planos;
    - Assinatura "Gratuito";
    - em "O que você quer mudar", vídeos curtos com "Disponível no Premium" e "Ver os planos".
- **E · Desfazer:**
  - "Voltar ao teste original" devolveu o fim em 12/12, 18:32:42. O serviço e a notificação
    fixa voltaram;
  - tirei a faixa das 20h30 e o Afinador, e o serviço desligou como antes;
  - voltei ao Test Store: "Premium", e o nativo com `premium` true.

### Ajuste da revisão (PR #58, 06/12)

- **Estatísticas no gratuito:** na revisão, o responsável pediu que os textos vazios que
  dependem da janela falem dela. Com zero itens na janela, aparecem:
  - recaídas: "Nenhuma recaída nos últimos 7 dias";
  - check-ins: "Nenhum check-in nos últimos 7 dias";
  - botão de emergência: "O botão de emergência não foi usado nos últimos 7 dias";
  - vitórias: "Nenhuma vitória nos últimos 7 dias".
- Todos têm a forma de 1 dia; o número é o tamanho da janela, e por isso não há forma de zero.
- No teste e no Premium, os textos continuam os de sempre.
- As vitórias por origem ("No botão de emergência: nenhuma vitória") não falam de tempo e
  ficaram como estão.
- Teste novo em `freePlan.test.tsx`. 2 mutações de controle, ambas pegas: ignorar a janela, e
  usar o texto da janela também no Premium.

### Fica para o passo 5 (ordem da spec, seção 6)

- O aviso de fim do teste e a notificação de fim (S3 e a parte "notificação de fim chega" do
  S4);
- a tela de transição (S5);
- a pausa dos vídeos curtos e "ativar conteúdo adulto" (S6).

## Fase 6 · Passo 3 · Tela de assinatura e Perfil → Assinatura (06/12/2026)

Branch `fase6/tela-assinatura`, a partir da `main` com o PR #56.

### Documentação consultada

- **Política de assinaturas do Google Play** (support.google.com, answer 9900533):
  - a oferta mostra, sem nenhum toque a mais, o preço, a periodicidade da cobrança, a
    renovação automática, se a assinatura é necessária para usar o app e como cancelar;
  - é violação mostrar o anual "principalmente em custo mensal": o total cobrado vem em
    destaque, e o equivalente por mês é texto secundário;
  - a tela deixa claro que dá para usar o app sem assinar, com o botão de fechar visível.
- **Google Play Billing, assinaturas:** o link da área de assinaturas é
  `https://play.google.com/store/account/subscriptions`. A forma com `sku` e `package`,
  que abre direto a nossa assinatura, depende do identificador do produto no Google Play
  (passo 6).
- **RevenueCat:** o produto traz `pricePerMonthString` e `pricePerYearString`, já formatados
  pela loja. O equivalente por mês do anual e os 12 meses do mensal vêm daí: o app não faz conta
  de dinheiro.

### O que entrou

- **`src/domain/subscriptionOffer.ts`:**
  - economia do anual sobre 12 meses do mensal, em porcentagem inteira, arredondada para
    baixo, em centavos;
  - null sem economia, com moedas diferentes ou sem um dos planos;
  - o anual pré-selecionado.
- **`SubscriptionPlan`** ganhou `pricePerMonthLabel` e `pricePerYearLabel` (da loja; null quando
  ela não informa, e a tela não mostra).
- **Tela de assinatura** (`app/plans.tsx`, `PlansScreen`):
  - o que o Premium inclui (sem promessa de detectar sites e sem termo explícito);
  - anual em cima, selecionado, com o total por ano em destaque e, embaixo, o equivalente por
    mês e a economia ("45% sobre 12 meses do mensal (R$ 238,80)"); mensal embaixo;
  - planos como opção de rádio para o leitor de tela, com preço e detalhes no nome;
  - textos de renovação, periodicidade, cobrança pelo Google Play e cancelamento do plano
    escolhido, antes do botão;
  - "Restaurar compras", termos e privacidade, "Agora não" e a lembrança do plano gratuito;
  - estados: carregando, sem internet, erro da loja, indisponível (todos com "Tentar de
    novo"), abrindo o Google Play, pendente, cancelada (sem mensagem), erro na compra e
    sucesso;
  - com o Premium ativo, não oferece os planos: "Você já tem o Premium" e "Gerenciar
    assinatura".
- **Perfil → Assinatura** (`app/subscription.tsx`, `SubscriptionStatusScreen`):
  - plano atual: teste ("Termina em 5 dias, em 11 de dezembro de 2026", "Termina amanhã",
    "Termina hoje"), Premium ("Renova em..." ou "Termina em..., sem renovação") ou gratuito;
  - "Ver os planos" (fora do Premium), "Restaurar compras" e "Gerenciar assinatura";
  - aviso quando a última consulta falhou (vale o último estado conhecido).
  - No Perfil, o item "Assinatura" mostra o plano atual.
- **Termos e privacidade:** `TERMS_URL` e `PRIVACY_POLICY_URL` (`.env.example`), só https,
  conferidos no build e no app. Sem endereço (até a Fase 7), a tela mostra "Termos de uso: em
  preparação".
- **`getAppPremiumTracker`:** recria o estado se o serviço mudar (só acontece nos testes).

### Testes

- 1255 no Jest (eram 1213), com as duas telas sobre as rotas reais e o serviço falso.
- **5 mutações de controle**, todas pegas:
  - mensal pré-selecionado;
  - mensagem na compra cancelada;
  - sem o texto de cancelamento;
  - economia arredondada para cima;
  - planos oferecidos a quem já é Premium.
- Um teste confere que nenhum texto da assinatura fala em sites, navegação, domínio ou endereço.

### No S22 (06/12, development pelo Metro, tema escuro, fonte do sistema em 1,15)

- **Test Store (com o Premium da compra anual de teste):** Perfil → Assinatura mostrou
  "Premium" e "Renova em 6 de dezembro de 2026" (renovação acelerada). "Gerenciar assinatura"
  abriu a área de assinaturas do Google Play.
- **Serviço falso:**
  - Perfil → Assinatura mostrou "Teste do Premium" e "Termina em 6 dias, em 12 de dezembro de
    2026";
  - "Ver os planos": anual selecionado, "R$ 129,90 por ano", "Equivale a R$ 10,82 por mês" e
    "Economia de 45% sobre 12 meses do mensal (R$ 238,80)"; mensal "R$ 19,90 por mês";
  - os textos obrigatórios aparecem antes do botão;
  - "Assinar o plano anual" deu "Pronto, o Premium está ativo"; depois, Perfil → Assinatura
    mostrou "Renova em 6 de dezembro de 2027".
  - Limpo depois pelas ferramentas do app ("Falso: apagar a compra" e de volta ao Test Store).
- **Falta:**
  - a tela de planos com o Test Store, que só aparece quando a compra anual de teste expirar
    (renovação acelerada);
  - fonte no máximo e TalkBack, no roteiro S9.

## Fase 6 · Passo 2 · RevenueCat com o Test Store (05 e 06/12/2026, PR #56)

Branch `fase6/assinatura`, a partir da `main` com o PR #55.

### Documentação consultada (05/12/2026)

RevenueCat: Test Store, instalação no React Native e no Expo, configuração do SDK,
CustomerInfo, projetos e chaves, produtos e ofertas, identificação, restauração, preços,
segurança de dados do Google Play e atributos.

- **Test Store:** todo projeto novo já vem com um, com produtos de exemplo. Não precisa de
  conta do Google nem de forma de pagamento. A compra abre uma janela do próprio SDK
  ("compra com sucesso", "compra com falha" ou "cancelar"). Preço, duração e identificador
  do produto **não se editam depois de salvos**. Renovação acelerada: mensal a cada 5 min,
  anual a cada hora, até 5 vezes. Exige `react-native-purchases` 9.5.4 ou mais nova.
- **A chave do Test Store num build de release derruba o app de propósito:** o SDK registra
  um erro, mostra um alerta e fecha o app. Isso vale para qualquer build com
  `debuggable=false`, incluindo os testes interno e fechado do Google Play. No React Native
  não há como desligar isso. **Conflito com a spec 05, 5.12:** a prévia (`assembleRelease`)
  não pode usar a chave do Test Store. Levado ao responsável.
- **`launchMode`:** o RevenueCat avisa que `singleTask` (o padrão do Expo, e o da nossa
  `MainActivity`) pode cancelar compras, e recomenda `singleTop` ou `standard`. Levado ao
  responsável.
- **Conta:** o plano é gratuito até US$ 2.500 de receita por mês. Na criação, o cartão é
  pedido, mas é **opcional**.
- **Dados:** o SDK envia o histórico de compras ligado ao identificador anônimo
  (`$RCAnonymousID:...`), além do idioma, da moeda e das informações de aparelho, sistema e
  versão. O identificador de publicidade só vai com integrações ou com a chamada explícita
  dos identificadores, que **não usaremos**.
- **Reinstalar:** a documentação diz que dá um identificador anônimo novo. "Restaurar compras"
  junta as compras da mesma conta Google; a regra de transferência padrão do projeto fica como
  está. **Corrigido no S22 (06/12):** o SDK guarda o identificador no Block Store do Google,
  fora do `allowBackup`, e pode recuperá-lo depois de reinstalar. Ver "Block Store", abaixo.

### Decisões do responsável (05/12/2026)

1. **A prévia usa o serviço falso.** O Test Store fica só no development. Entra uma trava no
   build para a produção nunca sair com a chave do Test Store.
2. **`launchMode` da `MainActivity` vai para `singleTop`.** Depois da troca, conferir no
   S22:
   - toque nas notificações (check-in, marco, recomeço), com o app aberto e fechado: abre a
     tela certa, sem uma segunda cópia do app;
   - a tela de interrupção;
   - o botão de emergência;
   - a abertura pelo Metro.

### Divergências da spec 05 (para o planejamento corrigir no fechamento)

- **5.12:** a spec diz "development e prévia com a [chave] do Test Store". Ficou: development
  com o Test Store; **prévia com o serviço falso**, porque a prévia é build de release e o
  SDK fecha o app de propósito com a chave do Test Store; produção com a do Google Play.
- **`launchMode` `singleTop`** (recomendação do RevenueCat, para a compra não ser cancelada
  ao voltar pelo ícone) não está na spec. Entra por plugin de configuração, junto com o
  `setIntent` no `onNewIntent` da `MainActivity`, sem o qual o link de emergência com o app
  fechado abria no Início (ver "Prévia (06/12/2026)").
- **Block Store** (não está na spec nem no doc 02): o SDK guarda o identificador anônimo no
  backup do Google. **Fica** (responsável, 06/12); entra na declaração de segurança de dados
  da Fase 7 (ver "Block Store").
- **5.7, no Test Store:** o Test Store só aceita preço em **dólar**. Os produtos `mensal` e
  `anual` (Premium, assinatura com renovação automática, sem teste grátis) foram criados com
  US$ 19,90 e US$ 129,90, os mesmos números dos preços em reais, para a economia do anual ser
  a mesma. Os reais vêm do Google Play no passo 6.
- **5.7, a oferta:** o RevenueCat já tinha criado uma oferta `default` (com os produtos de
  exemplo), então o responsável criou a nossa com o identificador **`standart`**. O app não
  depende do identificador: usa a oferta marcada como padrão no painel (`offerings.current`).
  Por isso, a `standart` precisa estar marcada como padrão. Direito de acesso: `premium`.

### Biblioteca

- `react-native-purchases` **12.1.0**, instalada com `npx expo install`. A versão mais nova
  no npm em 05/12 exige `react-native` 0.88 ou mais nova. Sem plugin do Expo; código
  nativo pelo autolinking (`purchases-hybrid-common` 21.3.0). Sem o pacote de interface.
- **Manifesto de development juntado:** só uma permissão nova,
  `com.android.vending.BILLING`, e nada de `AD_ID`. Entram também atividades do SDK e do
  Billing (`ProxyBillingActivity`, a janela do Test Store e um proxy da Amazon, que fica
  inativo). O `check:manifest` falha até a BILLING entrar na lista de permitidas, o que
  está previsto neste passo (S14).

### O que entrou

- **`src/subscription/`** (só a integração):
  - `types.ts`: a interface própria `SubscriptionService` (planos e preços, Premium,
    comprar, restaurar, aviso de mudança), com os motivos de falha que a tela distingue;
  - `RevenueCatSubscriptionService`: configura o SDK no primeiro uso, uma vez só;
  - `FakeSubscriptionService`: preços de lançamento, compra e "conta" guardadas, e
    resultado forçado da próxima operação;
  - `UnavailableSubscriptionService`: produção sem chave; nunca dá Premium;
  - `selection.ts`: development com o RevenueCat, ou o falso se escolhido ou sem chave;
    prévia sempre com o falso; produção com o RevenueCat, ou nenhum sem chave, **nunca o
    falso**;
  - `testStore.ts`: a escolha e a compra falsa, no chave-valor das ferramentas de teste.
- **Privacidade, no `configure`:**
  - sem `appUserID` (identificador anônimo);
  - `deviceIdentifierCollectionMode: MANUAL_ONLY`: o SDK não envia identificador do
    aparelho por conta própria, e `collectDeviceIdentifiers` nunca é chamado;
  - `diagnosticsEnabled: false`;
  - nada de `logIn`, atributos ou integrações.
  - **Logs:** `DEBUG` no development; fora dele, nível `ERROR` e um `setLogHandler` vazio,
    que tira os logs do SDK até do logcat.
- **Chaves por variante** (`app.config.ts`, `resolveRevenueCatKey`):
  - development: `REVENUECAT_TEST_STORE_API_KEY`;
  - prévia: nenhuma;
  - produção: `REVENUECAT_GOOGLE_API_KEY`. **Trava:** a produção só aceita chave que
    começa com `goog_`, e no EAS (`EAS_BUILD`) sem chave também derruba o build.
  - Segunda barreira no app (`resolveRevenueCatApiKey`, em `variant.ts`): na produção, só
    `goog_`; na prévia, nenhuma.
  - No computador, as chaves ficam no `.env.local`, fora do git (modelo: `.env.example`).
- **Último estado conhecido** (`src/features/plan/premiumTracker.ts` e `usePremium.ts`):
  - consulta ao abrir o app e ao voltar do segundo plano;
  - uma consulta que falha mantém o estado e marca "desatualizado": **nunca rebaixa**;
  - compras, renovações e fins chegam pelo aviso do serviço.
- **`singleTop`:** plugin `plugins/with-main-activity-single-top.js`, que também põe o
  `setIntent(intent)` no `onNewIntent` da `MainActivity` (06/12).
- **`check:manifest`:** `com.android.vending.BILLING` na lista de permitidas, em todas as
  variantes. Teste novo: a `AD_ID` continua acusada.
- **Tela de conferência → "Assinatura"** (só development; as ferramentas completas ficam
  para o passo 8):
  - serviço em uso, chave configurada ou não, plano agora e estado do Premium;
  - planos e preços, comprar mensal e anual, restaurar;
  - no falso, "tirar o Premium do aparelho" e "apagar a compra";
  - troca entre Test Store e falso (recarrega o JS).
- **Jest:** o SDK é simulado no `jest.setup.ts` (é ESM com código nativo e não carrega no
  Jest), com os valores reais dos enums. O armazenamento das ferramentas de teste fica em
  memória.

### Testes

- 1213 testes no Jest (eram 1121).
- **10 mutações de controle**, todas pegas:
  - plugin sem o `setIntent` no `onNewIntent` (06/12);
  - `appUserID` no `configure`;
  - coleta automática de identificadores;
  - logs fora do development;
  - prévia com o Test Store;
  - produção com o serviço falso;
  - rebaixar sem internet;
  - produção aceitando a chave de teste, no `app.config` e na segunda barreira;
  - Premium por outro direito que não o `premium`.

### Block Store (para a declaração de segurança de dados)

Visto no logcat do development (06/12, 14:57) e conferido no código do SDK
(`purchases-android` 11.5.0, dentro do `react-native-purchases` 12.1.0, classe
`com.revenuecat.purchases.blockstore.BlockstoreHelper`):

- **O que grava:** só o identificador anônimo (`$RCAnonymousID:...`), no **Block Store** do
  Google Play Services, com backup na nuvem ligado (`setShouldBackupToCloud`). Log: "Block
  store: Storing UserID: ... in Block store". Na abertura seguinte: "Not storing user id since
  there is one already present".
- **Para que serve:** numa reinstalação, ou num aparelho novo restaurado da mesma conta Google,
  o SDK lê o identificador guardado e **liga o identificador novo ao antigo** (alias no
  RevenueCat). Com isso, as compras voltam sem "Restaurar compras".
- **Quando funciona** (documentação do Google, developer.android.com/identity/block-store):
  - no mesmo aparelho, só com o backup do Google ligado (Configurações → Google → Backup);
  - em aparelho novo, pelo fluxo de restauração do Google;
  - com criptografia de ponta a ponta no Android 9 ou mais novo, com bloqueio de tela.
- **Fica fora do `allowBackup="false"`:** o Block Store é um canal à parte. Nenhum dado do app
  vai por ele: nada de compulsões, uso ou estatísticas, nem o banco.
- **A documentação do RevenueCat não fala disso.** Pelo contrário: diz que reinstalar gera um
  identificador anônimo novo.
- **Como desligar** (não documentado pelo RevenueCat, visto no código): a biblioteca
  `com.google.android.gms:play-services-auth-blockstore` 16.4.0 entra como dependência de
  execução do SDK. Se for excluída no Gradle, o SDK registra "Cannot find Blockstore at
  runtime. Disabling automatic backups." e não usa o Block Store. Exigiria um plugin de
  configuração. **Não feito:** decisão do responsável e do planejamento.
- **Decidido pelo responsável (06/12/2026): o Block Store fica.** Ele guarda só o identificador
  anônimo e devolve a assinatura depois de reinstalar. A dependência não é excluída.
- **Para a declaração de segurança de dados (Fase 7):** declarar o identificador anônimo do
  RevenueCat (identificador do app, para gerir as compras) junto com o histórico de compras
  (spec 05, 4.4). Registrar que o identificador também fica no backup do Google da conta do
  usuário (Block Store, criptografado de ponta a ponta no Android 9 ou mais novo, com bloqueio
  de tela), e que nenhum dado do app vai por esse caminho.

### No S22 (06/12/2026, development pelo Metro)

- **Permissão de notificações:** o app de development estava com `POST_NOTIFICATIONS`
  negada, e o disparo de teste do check-in não aparecia. Concedida pelo
  `adb shell pm grant br.com.quedo.app.dev android.permission.POST_NOTIFICATIONS` (avisado ao
  responsável).
- **`singleTop` no APK:** `launchMode` 0x1 na `MainActivity`.
- **Notificações** (check-in, recomeço e marco, pelo disparo de teste), tocando no texto da
  notificação:

  | | aberto | segundo plano | fechado (processo morto) |
  |---|---|---|---|
  | check-in | ok | ok | ok |
  | recomeço | ok | ok | ok |
  | marco | ok | ok | ok |

  Em todos, uma só `MainActivity`, na mesma tarefa. As três abrem o app pelo intent do
  lançador; fechado, ele abre no Início.
- **Tela de interrupção** (Reddit como app de risco só para o teste; tirado depois pelo
  Perfil → Apps de risco): abre por cima do app. "Emergência" abre "Este momento vai passar",
  com uma só `MainActivity` na tarefa; voltar retorna para onde estava.
- **Link de emergência** (`quedo-dev:///emergency?source=...`):
  - app aberto e em segundo plano: abre a emergência na mesma `MainActivity`;
  - **processo morto, com a tarefa nos recentes:** o app volta para a frente no Início, sem
    a emergência (com `NEW_TASK` e também com `CLEAR_TOP | SINGLE_TOP`). No development, a
    abertura a frio passa pela `DevLauncherActivity`, então o resultado sozinho não bastava.
    Repetido na prévia: mesmo defeito, corrigido (abaixo).
- **Abertura pelo Metro:** funciona. Depois de abrir a frio, a `DevLauncherActivity` pode
  ficar por cima; resolve com `am force-stop`, `adb reverse` e o link do Metro de novo.
- **Test Store:**
  - planos US$ 19,90 e US$ 129,90, da oferta `standart`;
  - cancelar: "Compra cancelada.";
  - compra com falha: "Não deu certo: problema na loja...";
  - **primeira compra válida deu "pendente":** os produtos estavam ligados a um direito
    `quedo_pro`, criado na configuração inicial do painel, e não ao `premium`. O responsável
    criou o `premium` e ligou o mensal e o anual. A compra mensal antiga passou a dar Premium
    sozinha;
  - depois da correção: "Restaurar compras" → "Compras restauradas: Premium ativo."; assinar o
    anual → "Compra concluída: Premium ativo." (ativo até 16:14, renovação acelerada de 1
    hora);
  - logs do SDK: "Found 0 unsynced attributes" (nenhum atributo), identificador anônimo.

### Prévia (06/12/2026): emergência com o app fechado

- **Primeiro APK de prévia saiu com a configuração do development** (`assets/app.config`:
  `environment: development`, esquema `quedo-dev` e a chave do Test Store), porque o
  `assembleRelease` rodou sem `APP_ENV=preview`. O nativo vem do prebuild, mas a configuração
  que o JS lê é gerada **durante o Gradle**. Ao abrir, o próprio RevenueCat mostrou "Wrong API
  Key" e avisou que fecharia o app: a barreira do SDK funcionou. Refeito com `APP_ENV=preview`
  também no Gradle (1 min 42 s, incremental): `environment: preview`, `quedo-preview` e **sem
  chave**; `check:manifest` OK. A receita do CLAUDE.md (seção 10) foi corrigida. Na produção
  pelo EAS, o perfil do `eas.json` define o ambiente para o build todo.
- **Onboarding curto** pelos toques do `adb` (o Maestro não conseguiu subir o driver no
  aparelho: "Device server died" e, numa tentativa, `INSTALL_FAILED_VERIFICATION_FAILURE`).
  Sem permissões: a prévia fica sem serviço em primeiro plano, e o `am kill` mata o processo.
- **Link de emergência** (`quedo-preview:///emergency?source=interruption`, `NEW_TASK`):

  | | aberto | segundo plano | fechado (processo morto, tarefa nos recentes) |
  |---|---|---|---|
  | só `singleTop` | emergência | emergência | **Início** (`LaunchState: COLD`) |
  | `singleTop` + `setIntent` | emergência | emergência | **emergência** (`COLD`) |

  Sempre uma só `MainActivity`. Na Fase 4, com o `singleTask`, o caso fechado já abria na
  emergência: a regressão veio da troca para `singleTop`.
- **Causa:** com `singleTop`, o Android recria a `MainActivity` com o intent antigo (o do
  ícone) e entrega o link pelo `onNewIntent`. O Expo descarta esse intent enquanto o app
  carrega (`ReactActivityDelegateWrapper.onNewIntent`: `if (!loadAppReady.isCompleted) return
  false`), e o JS lê o intent antigo.
- **Correção:** a `MainActivity` guarda o link novo (`setIntent(intent)`) no `onNewIntent`.
  Entra pelo mesmo plugin do `singleTop` (`keepNewIntent`), que para o prebuild com erro se a
  `MainActivity` gerada mudar. Testada primeiro editando a `MainActivity` gerada da prévia; a
  saída do plugin é o mesmo código.
- **Sem efeito colateral:** depois da emergência, o ícone abre no Início com o app em segundo
  plano e com o processo morto (o Android recria a tela com o intent original; o `setIntent`
  só vale enquanto o processo vive).
- As notificações de check-in, recomeço e marco abrem pelo intent do ícone e não dependem
  disso.
- A prévia ficou instalada no S22 (`br.com.quedo.app.preview`, com onboarding feito e sem
  permissões).

## Fase 6 · Passo 1 · Regras do plano, teste de 7 dias e migração (05/12/2026)

Branch `fase6/plano`, a partir da `main` com o PR #54. Migração própria: **`0011`**.

### O que entrou

- **`src/domain/plan.ts`** (regras puras):
  - `createTrial`: o teste termina exatamente 7 × 24 h depois (`TRIAL_DURATION_MS`);
    `isTrialActive` com o fim exclusivo;
  - `getPlanState`: `premium` se a assinatura está ativa (ganha do teste), `trial` até o
    fim, `free` depois ou sem teste;
  - `getPlanAccess`: as linhas da 5.1 (compulsões, monitoramento, preventivas, corte dos
    marcos em 7, janela de 7 dias das estatísticas, cartão dos apps de risco), com
    `canBeActive`, `isMilestoneLocked` e `getStatsWindowStart`;
  - `getTrialDaysLeft` (por dia do calendário), `getTrialNoticeDays` (véspera e dia do fim)
    e `getMaxPreventivePerDay` (0 no gratuito; 3 na véspera e no dia do fim do teste; 4 nos
    outros dias e sempre no Premium);
  - `needsTrialOnOpen`: quem concluiu o onboarding e não tem teste.
- **Banco (`0011`):** `settings.trial_started_at`, `trial_ends_at` e
  `plan_transition_seen_at`, só `ALTER TABLE ADD`, sem CHECK (como a `0008` e a `0009`).
  `compulsion_pauses` fica para o passo 5 (uma migração por passo).
- **Repositório:** `settings.getTrial()` e `settings.startTrial(agora)`, que começa uma vez
  só (com um teste guardado, não muda nada). "Apagar meus dados" zera o teste: o próximo
  onboarding dá outro (aceito, spec 05, 3).
- **Onde o teste começa:**
  - no "Começar" do resumo do onboarding, no mesmo instante do início das compulsões;
  - na abertura do app (`initializeDatabase`, logo depois das migrações), para quem já
    concluiu o onboarding e não tem teste: quem usava o app ao instalar a Fase 6 (S2).

### Interpretações (a confirmar na revisão)

1. **Sem tela neste passo.** O aviso dos 7 dias no resumo do onboarding e os dias restantes no
   Início (5.2) ficam para o **passo 4**, junto com as outras telas do plano, para os textos
   novos irem juntos à revisão. Neste passo, o teste só existe no banco e nas regras.
2. **`premiumActive`** é um parâmetro das regras até o passo 2, quando vier do serviço de
   assinatura (último estado conhecido).
3. Refazer o onboarding pela ferramenta de development ("Refazer o onboarding") **não** dá
   outro teste: o `startTrial` não troca um teste guardado. Só "Apagar meus dados" (ou
   reinstalar) dá.

### Testes

1121 testes no Jest (1092 antes). Novos:
- `src/domain/plan.test.ts` (20): datas do teste (fim exato, exclusivo, véspera na virada do
  mês e do ano, fim logo depois da meia-noite), dias restantes, estado do plano, todas as
  linhas da 5.1 e as preventivas por dia;
- `src/features/plan/trialOnOpen.test.ts` (3): teste na primeira abertura, aberturas
  seguintes e nada durante o onboarding;
- repositório (4): começar, começar uma vez só, apagar os dados; o "Começar" do onboarding
  começa o teste no mesmo instante; migração `0011` sobre um banco da Fase 5 com dados.
- **Mutações de controle**, todas pegas: véspera sem a vaga a menos; cadeado já no marco de 7;
  teste durante o onboarding; assinatura sem ganhar do teste; fim inclusivo; segundo
  `startTrial` trocando o teste.

### No S22 (05/12, 18:31 a 18:33, development pelo Metro, sem build novo)

- **Antes** (cópia de leitura do banco): 11 migrações; onboarding concluído; uma compulsão
  (dados de teste do fluxo (h) de 04/12); 2 alcances de marco, motivação e catálogo.
- App fechado (`am force-stop`) e aberto pelo endereço do Metro às 18:32:30.
- **Depois:** **12 migrações**; `trial_started_at` 18:32:42 (a primeira abertura) e
  `trial_ends_at` 12/12/2026 às 18:32:42, exatamente 604.800.000 ms depois;
  `plan_transition_seen_at` nulo; **as contagens de todas as tabelas iguais às de antes**
  (S2: "nada perdido").

## Fechamento da Fase 5: critérios de aceite (04/12/2026)

### Critérios de aceite (spec 04, seção 8)

| Critério | Situação | Evidência |
|---|---|---|
| Catálogo validado, embutido, em cache e atualizado do R2, com a fonte no repositório | ok | Passo 1 (PR #36): validação, catálogo embutido, cache em `content_catalog` e fonte em `content/catalog.pt-BR.json`. P3 de verdade no R2 (bloco D, PR #49): v2 → v3 no S22. P4: catálogo inválido ignorado. P2: textos do catálogo embutido sem internet, no development (bloco E) e na prévia instalada do zero (bloco F) |
| Hospedagem no R2 com publicação sem credenciais no repositório; produção impedida de usar `r2.dev` | ok | Passo 2 (PR #37): `content:publish` com a credencial no Gerenciador de Credenciais do Windows; nada de `.wrangler/` nem `.env` no repositório. Barreira no `app.config.ts` e no app (`resolveContentBaseUrl`), com testes; no bloco F, `expo config` e `expo prebuild` de produção com o `r2.dev` recusados |
| Marcos com alcance, desbloqueio permanente, celebração (inclusive "de novo") e as regras de início com N dias e primeira abertura | ok | Passo 3 (PR #38), com Jest. P1 (primeira abertura sem chuva de celebrações, passo 3 no S22), P5 e P7 ("Você chegou de novo a 7 dias", vídeo disponível na quebra) no bloco A. Celebrações reais: 14 dias (29/11) e duas pendentes, uma de cada vez (04/12). Correções nos PRs #48 e #50 (celebração só depois da importação) e #52 ("Ver o marco" na aba Progresso) |
| Aba Progresso completa, com o card do Início abrindo a aba filtrada | ok | Passo 3 (PR #38). P6 no bloco A; fluxo Maestro (g); TalkBack pelo responsável (02/12) |
| Vídeos com `expo-video`, selo de IA e estados de erro, sem permissão nova | ok, com a decisão de 23/11 | Passo 4 (PR #39). Selo no vídeo de 3 dias de B (P5, bloco A); "sem internet" no P2 (blocos E e F); vídeo tocando pelo `r2.dev` no development e na prévia. Permissões: a `WAKE_LOCK` do ExoPlayer bloqueada; a `ACCESS_NETWORK_STATE` liberada pelo responsável (23/11), sem pedido ao usuário. `check:manifest` ok nas três variantes |
| Notificação de marco no nativo, com as regras da 5.5, a quebra vista pelo nativo e vetores compartilhados | ok | Passo 5 (PR #40): vetores do dia de marco (17) em Jest e JUnit; mutações pegas nos dois lados. Marco real às 9h com o app fechado (bloco B, 29/11) e no primeiro desbloqueio depois das 9h (04/12, 19:18:34). P7b e P9 (bloco C): o nativo usou a quebra que viu. P8 (bloco A): só a versão neutra na tela bloqueada |
| Histórico de uso por hora e app, com os dias anteriores do sistema e importação idempotente | ok | Passo 6 (PR #41): importação idempotente numa transação, com Jest. No S22: dias anteriores lidos do Android (passo 6 e P12 da instalação nova). P10 (bloco B): totais por dia e por app batem com o "Tempo de uso" do Android |
| Ponto de partida e tempo recuperado | ok | Passo 6 (PR #41) e passo 7 (PR #43), com Jest (as duas origens). P12: ponto de partida de 2 min por dia, origem "antes do início", conferido à mão (bloco E); tempo recuperado de 6 min no total e na semana, conferido à mão com 01 a 03/12 (04/12) |
| Aba Estatísticas completa, com cálculos em `src/domain/` testados e os avisos de monitoramento gravados | ok | Passo 7 (PR #43). P10, P11 e P13 (blocos A e B); aviso real de app de risco gravado em `monitoring_alerts` (bloco A); fluxo (i); TalkBack pelo responsável |
| Migração testada em Jest e no aparelho sobre o banco existente | ok | `0007` (passo 1: 8 migrações no S22, dados preservados), `0008` (passo 3: 8 → 9, nenhuma linha perdida), `0009` e `0010` (passo 7: 11 migrações aplicadas sobre o banco com dados). Testes de migração no Jest, inclusive "preserva todas as linhas" |
| Ferramentas de teste ausentes em prévia e produção | ok | Prévia instalada no S22 (bloco F): sem "Monitoramento (base)" nem "Componentes" no Perfil, não depurável. A produção usa o mesmo caminho de código (`variant.environment` diferente de `development`), como aceito na Fase 4 |
| Roteiro P1 a P15 executado com o responsável | ok | Tabela abaixo |
| `lint`, `typecheck` e `test` no CI; `NOTAS-APP.md` atualizado | ok | CI verde nos PRs #36 a #52; o desta branch, ao abrir o PR. Este registro |

### Roteiro P1 a P15 (spec 04, seção 7)

| # | Situação | Onde |
|---|---|---|
| P1 | ✅ | Bloco D, pela evidência do passo 3 (sem chuva de celebrações) e do passo 6 (dias anteriores) |
| P2 | ✅ | Bloco E (development, modo avião) e bloco F (prévia instalada do zero, modo avião) |
| P3 | ✅ | Passo 1 (servidor falso) e bloco D (R2 de verdade, v2 → v3) |
| P4 | ✅ | Passo 1 e bloco D (servidor falso) |
| P5 | ✅ | Bloco A, com o selo de IA; fluxo (h) |
| P6 | ✅ | Bloco A |
| P7 | ✅ | Bloco A |
| P7b | ✅ | Bloco C |
| P8 | ✅ | Bloco A |
| P9 | ✅ | Bloco C, os dois casos |
| P10 | ✅ | Bloco B (dia sem telas de interrupção) |
| P11 | ✅ | Bloco A |
| P12 | ✅ | Bloco E (ponto de partida) e 04/12 (tempo recuperado) |
| P13 | ✅ | Bloco A (tema claro e fonte no máximo) e TalkBack pelo responsável (02/12) |
| P14 | ✅ | Página "Textos da Fase 5", aprovada pelo responsável em 04/12, com uma correção (nota do histórico dos avisos) |
| P15 | ✅ | Bloco F |

**A levar ao planejamento (spec 04):** a 5.8 fala de vitórias de uma origem só; o passo 7 contou
as duas (decisão do responsável no PR #43). As interpretações "a confirmar" de cada passo estão
nas seções dos passos 1 a 7.

## Fechamento da Fase 4: critérios de aceite e roteiro (21 e 22/11/2026)

O pedido citou a "seção 7"; na spec 03, a seção 7 é o roteiro M1 a M20 e a seção 8 são os
critérios de aceite. Seguem os dois.

### Critérios de aceite (spec 03, seção 8)

| Critério | Situação | Evidência |
|---|---|---|
| Módulo `monitoring-android` sem VPN, com as correções do doc 02 (4.1), substituindo o falso | ok | Passos 1 e 7 (PRs #22 e #28); `check:manifest` sem as permissões da VPN; `getMonitoring()` nativo no Android |
| Regras 5.2 no Kotlin, vetores em JUnit e Jest, mutação | ok | Passo 3 (PR #24); `moment-rules.json` nos dois lados; mutações registradas no passo 3 |
| Tela de interrupção: visibilidade, recuo, reserva, voltar preditivo | ok | Passo 4 (PR #25): reserva I-25 com o `labtarget`; M17 em 08/11; M2, M3 e M20 no roteiro |
| Notificações: check-in com ações, preventivas, recomeço, proteção pausada, limite de 6, sem alarme exato | ok | Passo 5 (PR #26); roteiro M10 a M13 e Bloco 7; `check:manifest` sem `SCHEDULE_EXACT_ALARM`/`USE_EXACT_ALARM`; tela bloqueada corrigida (M12, secreta) |
| Emergência completa, com sessões no banco | ok | Passo 6 (PR #27); M9 em 20/11 com as sessões no banco |
| Eventos idempotentes; migração 005 em Jest e no aparelho | ok | Passo 2 (PR #23): Jest e, no S22, as 5 migrações sobre o banco com dados |
| Permissões reais, vigilância, tela de estado, modo degradado | ok | Passo 7 (PR #28); M1 (11/11), M15 (08/11 e 21/11), serviço parado com o app fechado (21/11) |
| Sobrevive a fechar o app, à morte do processo e ao reinício (M14) | ok | `kill -9` no passo 2; serviço recriado pelo Android em 14/11; M14 em 15 e 16/11 |
| Manifesto só com as permissões da lista | ok | `check:manifest` em desenvolvimento, prévia e produção (21/11) |
| Ferramentas de teste ausentes em prévia e produção | ok (decisão do responsável, 22/11) | Prévia instalada e vista no S22 (21/11): sem as ferramentas no Perfil e `debug*` inertes (não depurável); produção: build de release com `check:manifest` ok (21/11), mesmo caminho de código da prévia, sem instalar. O responsável aceitou essa evidência como suficiente |
| Pendências herdadas (5.12) e AP4 registrado | ok | Voltar preditivo (M17), borda do dia (vetores), limites e app nas duas listas (passo 3 e M8), `fontScale` (M16), AP4 (seção "AP4: resultado da investigação") |
| Roteiro M1 a M20 com o responsável | ok, com uma pendência para a Fase 8 | Tabela abaixo; chamada pela internet (Teams) fica para o teste fechado (decisão do responsável, 22/11) |
| `lint`, `typecheck` e `test` no CI; `NOTAS-APP.md` atualizado | ok | CI verde nos PRs #22 a #32; este registro |
| Bateria, sanidade (5.13) | ok | 22h53 fora do cabo (21 e 22/11): 1,73 mAh, 0,26% do consumo do aparelho, ~1,8 mAh por dia, sem falhas; ~0,5 mAh por dia a mais que o T6 do protótipo, ainda desprezível. Detalhes em "Bateria: resultado", acima. A medição oficial é da Fase 8 |

**Pendências para a Fase 8 (teste fechado), decididas pelo responsável em 22/11:**

- **Chamada pela internet (Teams)** com a tela de interrupção aberta: a tela deve sumir e
  deixar a chamada por cima, como no M20 do emulador. O código usa o mesmo sinal
  (`MODE_IN_COMMUNICATION`), mas isso não foi visto no aparelho.
- **Medição oficial de bateria** num build de loja, sem o cliente de desenvolvimento, e num
  dia de uso pesado (relatório 01, seção 6.1).

### Roteiro M1 a M20 (spec 03, seção 7)

| Item | Resultado | Quando |
|---|---|---|
| M1 permissões pelo onboarding | ok | 11/11 |
| M2 limite somado | ok | 20/11 |
| M3 "Ir para a tela inicial" | ok | 20/11 |
| M4 "Continuar" três vezes | ok | 20/11 |
| M5 "Ignorar o limite por hoje" | ok | 20/11 |
| M6 app de risco declarado | ok | 20/11 |
| M7 app de risco não declarado | ok | 20/11 |
| M8 app nas duas listas (e completo, depois do M4) | ok | 20/11 |
| M9 emergência pela tela | ok | 20/11 (e passo 6) |
| M10 "Tive uma recaída" pela notificação | ok depois da correção do Início | 12/11 (falhou na tela), 15/11 (ok) |
| M11 check-in respondido antes | ok | 15/11 |
| M12 tela bloqueada | ok depois de duas correções | 20/11 (falhou), 21/11 (ok, com e sem o serviço) |
| M13 recomeço | ok pela ferramenta; a regra de streak 0 só em Jest | 20/11 |
| M14 reinício | ok | 15 e 16/11 |
| M15 acesso ao uso revogado | ok | 08/11 e 21/11 |
| M16 fonte com o app aberto | ok | 07/11 |
| M17 voltar preditivo | ok | 08/11 (build temporário) |
| M18 tema escuro e fonte máxima | ok | 08/11 (tela de pausa) e 20/11 (emergência) |
| M19 textos | ok | Aprovados nos PRs; tela de pausa em 20/11 |
| M20 chamada | ok no emulador; Teams fica para a Fase 8 | 21/11 |

### Para o planejamento atualizar na spec 03

- **5.4, versão pública:** a completa é secreta (nunca aparece na tela bloqueada) e a neutra
  aparece no lugar, também quando a tela apaga com o serviço ligado (decisões de 20 e 21/11).
- **5.4, recomeço:** se o celular não for desbloqueado no dia seguinte inteiro, o recomeço
  expira à meia-noite (decisão de 14/11).
- **5.4, recomeço no desbloqueio:** o desbloqueio confere na hora o que venceu, porque em
  economia profunda o alarme das 9h pode estar adiado (21/11).

### Retomada (atualizada em 20/11/2026, 20:30): próximo passo, em 21/11

**Feito em 20/11 (detalhes em "Sessão de 20/11/2026", abaixo):** Blocos 2 e 3 completos;
Bloco 4 com M13 e o "ontem sem recomeço" ok e o M12 corrigido no código, ainda sem teste no
aparelho; teste da decisão de 14/11 no JUnit. PR aberto com o que já estava pronto.

**Em 21/11, nesta ordem:**

1. **Antes de abrir o app:** ler a fila do nativo. O dia de vídeos reprovado em 20/11 (streak
   de vários dias) deve ter gerado um recomeço no primeiro desbloqueio depois das 9h.
2. **M12 com a correção:** check-in 10 minutos à frente, S22 bloqueado; a notificação deve
   aparecer só como "Quedo / Você tem um lembrete.", sem botões; no desbloqueio, vira
   "Como foi hoje?" com os botões, sem tocar de novo.
3. **Bloco 5:** M15 de novo e serviço parado com o app fechado ("Parar só o serviço" e
   esperar um alarme).
4. **Bloco 6:** M20 no emulador `lab_android16` (`adb emu gsm call`) e, se houver uma segunda
   pessoa, pelo Teams. **Antes do Bloco 8**, porque precisa do build de desenvolvimento.
5. **Bloco 8:** builds de prévia e de produção (o `prebuild --clean` refaz a pasta
   `android/`); ferramentas ausentes, tela acesa, abertura a frio e `check:manifest` nos dois.
   No fim, **desinstalar o app de prévia** (avisar: apaga os dados dele) e refazer o
   `prebuild` de desenvolvimento.
6. **Bateria por último:** limite de teste desligado (já está), limite de vídeos de volta a 60
   (hoje está em 30 a partir de 21/11), `batterystats --reset` no cabo e uso normal fora dele.

**Estado do S22 ao encerrar 20/11:** build com a correção do M12 instalado; limite de teste
desligado; check-in às 21:45; limite de vídeos de 5 min só em 20/11 e 30 min daí em diante;
o X está nas duas listas e declarado.

### Retomada anterior (16/11/2026, 23:46)

**Bloco 7 concluído, menos a bateria.** Lido em 16/11 às 23:45, antes de abrir o app:

- **M14: ok.** A preventiva das 5h, agendada antes do reinício de 15/11, saiu às 05:12:02.
- **Recomeço esperando o desbloqueio: ok.** O S22 ficou com a tela apagada o dia todo. O
  primeiro desbloqueio foi às 23:44:19 (`usagestats`), e o recomeço saiu às 23:44:20.
- O check-in das 21:45 saiu às 21:54:35, sem resposta, e é removido à meia-noite.

**Próximo passo, em outro dia por decisão do responsável:** bateria (zerar o
`batterystats` no cabo e algumas horas de uso fora dele, sem abrir o Quedo) e os Blocos 2 a
6 e 8. Detalhes na seção "Retomada em 11/11/2026" e seguintes, logo abaixo.

**Sessão de 20/11/2026: Bloco 2 no S22 (tudo ok, com evidência no nativo e no banco):**

- **Teste da decisão de 14/11:** `restartWaitingAllDayExpiresAtMidnight` (JUnit). O
  recomeço que esperou o dia todo expira à meia-noite e não é reenviado, nem com a
  configuração antiga do JS. Três mutações derrubam o teste.
- **M2:** limite somado entre Instagram e YouTube; aviso e tela sobre o YouTube.
- **M3:** "Ir para a tela inicial" e nova tela ao reabrir.
- **M9:** emergência pela tela de pausa (respiração inteira, cronômetro, "Pular", "Ainda
  não") e pelo Início ("Pular" na motivação leva à pergunta, "Sim"). Duas sessões no banco.
- **M7:** X não declarado, só o aviso de app de risco.
- **M8:** X nas duas listas; uma tela só, a dos vídeos, que estourou primeiro.
- **M4:** três "Continuar", aviso de última vez, dia de vídeos reprovado (`third_continue`).
- **M8 completo:** com os vídeos encerrados, o X, já declarado, mostrou a tela do conteúdo
  adulto.
- **M6:** Reddit declarado, tela sem "Ignorar"; o 3º "Continuar" encerrou as telas sem
  recaída e sem dia reprovado.
- **M5:** depois de "Zerar o estado de hoje", "Ignorar" só na 3ª tela; dia reprovado.
- **Limite maior depois de estourar:** limite real em 5 min, tela; aumento para 30 com a
  mensagem de amanhã; a tela continuou com o limite de hoje (`limitToday` 5).
- **M19:** textos da tela de pausa aprovados pelo responsável.
- **Atenção para a bateria:** o limite de vídeos ficou em 30 min a partir de 21/11.

**Bloco 3 (20/11):** M18 na emergência com fonte no máximo (`font_scale` 2.0) e "Remover
animações" (escalas em 0): tudo legível, confirmado pelo responsável. Os ajustes voltaram
(animações em 1; fonte em 1.3, escolha do responsável).

**Bloco 4 (20/11):**

- **M12 falhou: o texto completo aparece na tela bloqueada.** O S22 está em "mostrar
  conteúdo" (`lock_screen_allow_private_notifications=1`), e com isso o Android ignora o
  `setPublicVersion` do `VISIBILITY_PRIVATE`. O responsável viu, bloqueado, "Você chegou ao
  tempo que definiu para hoje." em vez de "Quedo / Você tem um lembrete.". A preventiva
  (sentimento e motivação) e o check-in ("Tive uma recaída") também ficariam expostos.
- **Decisão do responsável (opção 1 de 3):** com o aparelho bloqueado, o app publica a versão
  neutra como conteúdo principal, sem ações, e troca pela completa depois do desbloqueio
  (verificação do serviço ou abertura do app). As outras opções eram esconder as notificações
  da tela bloqueada (foge da spec) ou manter e registrar.
- **M13: ok** pela ferramenta: uma notificação "Um novo dia", texto conferido. A regra
  "nenhuma se a streak era 0" só tem teste automatizado; a ferramenta dispara sempre. A
  preventiva da ferramenta também chegou (na etapa do M12 ela não tinha sido publicada).
- Recaída registrada hoje para ontem sem recomeço: já feito em 11/11.
- O dia de vídeos reprovado em 20/11, com streak, deve gerar um recomeço natural em 21/11.

**Correção do M12 (20/11, ainda sem teste no aparelho):**

- `NotificationHold.kt`: com o aparelho bloqueado (`isKeyguardLocked`), toda notificação
  (menos a permanente) sai com o título e o texto da versão pública e sem ações, e guarda
  em disco como refazer a completa (`quedo-monitoring-held`).
- A troca pela completa acontece no desbloqueio (`ACTION_USER_PRESENT`, registrado pelo
  serviço), a cada verificação do serviço e quando o app manda configuração. Usa o mesmo
  id, o horário original e `setOnlyAlertOnce`, para não tocar de novo. A que saiu da barra
  é esquecida e não volta.
- Sem o serviço (sem o acesso ao uso), a neutra só vira completa quando o app é aberto.
- JUnit: 76 (7 novos); 6 mutações derrubam testes; manifesto sem permissão nova.
- **Para testar:** bloquear, disparar pela ferramenta (com atraso) ou esperar um aviso real;
  conferir a neutra na tela bloqueada; desbloquear e conferir a completa, com as ações.

**Ao retomar:** subir o Metro com o vigia (ele caiu com o fim da sessão de sábado) e fazer o
`adb reverse tcp:8081 tcp:8081`.

### Retomada anterior: o próximo passo era o Bloco 1

Sessão encerrada em 09/11/2026, sem nenhuma tarefa rodando no computador.

**Estado do S22:** build de desenvolvimento com o código do PR #30. Dados apagados, app nas
boas-vindas. Acesso ao uso e sobreposição continuam concedidos; notificações, não. Nada foi
desinstalado.

**Para retomar:** conectar o S22, `adb devices`, voltar à `main` com `git pull` se o PR #30
já estiver integrado, subir o Metro (`npx expo start --dev-client --port 8081`) e fazer o
`adb reverse tcp:8081 tcp:8081`.

**O que falta em cada bloco:**

| Bloco | O que falta | O que exige do responsável |
|---|---|---|
| 1 · App zerado | **Começa desinstalando e reinstalando o app de desenvolvimento**, para ficar sem permissões. Depois: "Ative o acompanhamento" e "Agora não"; conferir a lista recolhida, a busca e a ordem; M1 e a janela do sistema das notificações | Onboarding duas vezes. Na segunda, Instagram e YouTube na moderação, Reddit e X como risco, pelo menos 1 dia sem recair |
| 2 · Limite de 1 minuto | M2, M3, M9 ("Pular", "Ainda não", "Pular" na motivação), M4, M8 completo depois do M4, M5, M6, M7, M8, limite maior salvo depois de estourar, M19 | Usar os apps. M4 e M6 levam pelo menos 15 min cada |
| 3 · Aparência | M18 na emergência, animações removidas | Fonte no máximo e remover animações nos Ajustes; desfazer depois |
| 4 · Tela bloqueada | M12, M13, recaída registrada hoje para ontem sem recomeço | PIN ou senha no S22 |
| 5 · Permissão e serviço | M15 de novo, serviço parado com o app fechado | Desligar e religar o acesso ao uso |
| 6 · Chamada | M20 no emulador `lab_android16` e pelo Teams | Segunda conta no Teams para ligar |
| 7 · Dois dias | Dia 1: M11, remoção à meia-noite (check-in às 23h30, sem responder), economia profunda (faixa perto das 5h, S22 parado e fora da tomada). Dia 2: bateria, M10, M14 com agendamentos. Manhã do Dia 3: recomeço esperando o desbloqueio depois das 9h | Mudar horários no Perfil; S22 fora da tomada à noite |
| 8 · Prévia e produção | Ferramentas ausentes, tela acesa, abertura a frio, `check:manifest` pela lista estrita nos builds de prévia e de produção | Onboarding e permissões no app de prévia |

M16, M17 e AP4 já feitos. Bloco 7 pode correr em paralelo aos outros. Ao final: critérios de
aceite da spec 03, seção 8, e aviso de fase pronta (CLAUDE.md, seção 11).

### Retomada em 11/11/2026: Bloco 1 e calendário do Bloco 7

PR #30 integrado. Branch `fase4/roteiro-final`, criada da `main`. Às 22:52 o app de
desenvolvimento foi desinstalado (autorizado pelo responsável) e reinstalado, sem
permissões.

**Bloco 1 em duas passadas, sem reinstalar de novo:** na primeira, "Agora não" nas três
permissões, dentro do app, o que não aciona a janela do sistema. Depois, "Apagar meus dados"
no Perfil volta ao onboarding com as permissões ainda nunca concedidas, e a segunda passada
é o M1.

**Calendário do Bloco 7.** Cada item depende do check-in de um dia diferente:

| Dia | O que entra |
|---|---|
| 11/11 (noite) | Recaída registrada hoje para ontem (item do Bloco 4); check-in às 23h45, sem responder; faixa 05h–06h para a preventiva; S22 fora da tomada e parado até de manhã |
| 12/11 (manhã) | Conferir: check-in removido à meia-noite, preventiva das 5h com o horário real de saída e **nenhum** recomeço |
| 12/11 | Bateria (zerar `batterystats` no cabo e algumas horas de uso fora dele); M10 com o check-in perto da hora e o app fechado; M14 reiniciando depois do M10 |
| 13/11 (manhã) | Recomeço esperando o desbloqueio: tela bloqueada até depois das 9h |
| 13/11 | M11 (check-in respondido no app antes da hora) |

**Bloco 1 concluído (11/11, confirmado pelo responsável):** passada 1 ("Agora não" nas três
permissões, "Ative o acompanhamento", "Agora não" escondendo o aviso e continuando
escondido ao reabrir, e a lista de apps nova: sugeridos no topo, "Ver outros apps", busca e
ordem) e passada 2 (M1: cada permissão abriu a tela certa, voltou como permitida, a janela
do sistema das notificações apareceu e a notificação permanente surgiu), tudo como descrito.

**Preparo da noite de 11/11, lido no S22 às 23:08:** as três permissões concedidas; serviço
ligado e notificação "Acompanhamento" na barra; recaída registrada para 10/11, com a base
da streak em 10/11 e nenhum recomeço agendado (`nativeRestartDays` vazio); check-in de 11/11
sem resposta e sem envio, com alarme às 23:45 (janela de 10 min); preventiva às 05:00, com o
sentimento "Tédio". Ao dormir, o responsável tira o cabo e deixa o S22 parado.

**Para conferir em 12/11, com o cabo:** se o check-in saiu e foi removido à meia-noite, a hora
real da preventiva (o alarme de economia profunda pode atrasar) e que não houve recomeço.
Sugestão: `adb shell dumpsys notification --noredact` e os eventos `notification_sent` da
fila do nativo, antes de abrir o app.

**Bloco 7, Dia 1: resultado (lido em 12/11, 22:43, antes de abrir o app):**

- **Check-in:** enviado às 23:54:21 de 11/11, dentro da janela de 10 minutos do alarme das
  23:45. Na manhã de 12/11 não estava mais na barra (id 1011 ausente; o responsável viu só a
  preventiva). **Remoção à meia-noite: ok.**
- **Preventiva da faixa das 05h:** enviada às 05:20:30, com o S22 fora da tomada e parado.
  **O atraso de 20 minutos em economia profunda está dentro do aceito pela spec (5.4).**
- **Recaída registrada hoje para ontem:** `restartSent` falso e `nativeRestartDays` vazio,
  sem notificação de recomeço. **Item do Bloco 4: ok.**
- Serviço ligado a noite toda (132 verificações), sem novo boot.

**Dia 2 replanejado:** o responsável conectou às 22:43 de 12/11, sem tempo para a bateria.
Por decisão dele, só o M10 fica para o check-in das 23:45 de 12/11. Novo calendário:

| Dia | O que entra |
|---|---|
| 12/11, quinta (noite) | M10 com o app fechado |
| 13/11, sexta | Sem computador; S22 em modo avião. **Às 9h, o S22 bloqueado**; o recomeço (agendado pela recaída do M10) deve sair no primeiro desbloqueio depois das 9h. O horário fica no evento `notification_sent` da fila do nativo, para ler no sábado sem abrir o app |
| 14/11, sábado | Ler os eventos de sexta antes de abrir o app; bateria; M11; Blocos 2 a 6 e 8; à noite, M14 reiniciando o S22 |
| 15/11, domingo (manhã) | Fim do M14: a preventiva das 5h, agendada antes do reinício, precisa sair |

**M10 (12/11, 23:55): passou no nativo e no banco, falhou na tela.**

- "Tive uma recaída" na notificação, com o app fechado: a notificação saiu da barra, o
  nativo marcou o check-in respondido e agendou o recomeço para 13/11.
- Ao abrir, o evento foi importado: o banco tem a recaída de 12/11 e o check-in de 12/11 com
  `source = notification`, às 23:55:42.
- **Defeito:** o Início continuou com "2 dias" e "Como foi hoje?", sem a recaída. O
  `HomeScreen` recarrega ao ganhar o foco e quando o app volta à frente, no mesmo instante em
  que a sincronização começa a importar. A leitura vence a importação, e o Início não escuta
  `dataChanges` para recarregar depois. Também afeta o usuário real: quem responde pela
  notificação e abre o app vê a contagem antiga até trocar de aba.
- **Para sábado:** o Início passar a recarregar depois de cada gravação (`dataChanges`), com
  teste que importa um evento depois do primeiro desenho da tela; repetir o M10 no aparelho.

**Sexta, 13/11, lida no sábado às 15:43 (antes de abrir o app):**

- Check-in enviado às 23:50:30 e removido à meia-noite; preventivas às 05:20:31 em 13/11 e
  em 14/11. Remoção e economia profunda repetiram o resultado da primeira noite.
- **O recomeço de 13/11 não saiu, e não é defeito:** o histórico de tela do `batterystats`
  mostra a tela desligada das 00:03 de 13/11 até a tarde de 14/11. Sem desbloqueio, o
  recomeço esperou e expirou à meia-noite (`nativeRestartDays` limpa os dias passados). O
  caminho "sai no primeiro desbloqueio depois das 9h" continua sem teste no aparelho.
- O `usagestats` só guardava os desbloqueios do dia; o histórico de tela do
  `dumpsys batterystats --history` (`+screen`/`-screen`) cobre os dias desde a última carga
  completa.
- **Ponto para o responsável:** a spec não diz o que fazer se o celular não for desbloqueado
  no dia seguinte inteiro. Hoje o recomeço se perde.

**Correção do M10 (14/11):** o `HomeScreen` agora também recarrega a cada gravação
(`dataChanges`). O teste novo importa um "Tive uma recaída" depois do primeiro desenho da
tela e falha sem a correção.

**Calendário a partir de 14/11:**

| Dia | O que entra |
|---|---|
| 14/11, sábado | M11; M10 de novo (check-in disparado pela ferramenta, respondido na notificação), que agenda o recomeço de domingo; Blocos 2 a 6 e 8; à noite, M14 reiniciando o S22 |
| 15/11, domingo (manhã) | Preventiva das 5h, agendada antes do reinício (fim do M14); **S22 bloqueado às 9h** e recomeço no primeiro desbloqueio depois disso; depois, bateria |

**Domingo, 15/11.** O Metro caiu com o fim da sessão de sábado e o teste não aconteceu; agora
ele sobe com um vigia que avisa se parar. A fila mostrou o check-in de sábado às 23:51, a
preventiva de domingo às 05:08 e o serviço religado sozinho pelo Android às 18:34 de sábado
(`origin=restart`).

- **M11: ok.** Check-in às 21:45, "Sem recaída" no app antes; até 21:55 nada chegou. O nativo
  tinha o dia respondido, sem envio, e o próximo alarme só à meia-noite.
- **M10 repetido: ok.** Check-in disparado pela ferramenta, app fechado, "Tive uma recaída"
  na notificação: a notificação saiu, o nativo agendou o recomeço para 16/11, e na abertura o
  Início já mostrou "0 dias", a mensagem de apoio e "Hoje: recaída registrada.", sem trocar
  de aba.
- **M14, primeira parte: ok.** Reinício às 22:03; em 3 minutos, `lastBootResult = started`, o
  serviço em primeiro plano com a notificação "Proteção ativa.", o evento
  `service_started origin=boot`, o recomeço de 16/11 preservado e o alarme da meia-noite
  agendado de novo.
- **Próximo:** fechar o M14 com o que foi agendado antes do reinício. Em 16/11, a preventiva das 5h e o recomeço
  no primeiro desbloqueio depois das 9h fecham o M14 e o recomeço esperando o desbloqueio.

O modo avião não afeta o roteiro: alarmes e notificações são locais. Na sexta, o check-in das
23:45 sai e fica sem resposta, o que só repete o teste da remoção à meia-noite.

O M11 saiu da noite de 11/11 porque, às 22:50, não havia tempo para ele e para a remoção à
meia-noite, que precisam de check-ins diferentes. Uma quebra da moderação no dia 11 não gera
recomeço, porque a streak começa em 0. No dia 12, uma quebra na moderação se junta à do M10
numa notificação só.

**Cuidados:**

- **M12 pode expor texto na tela bloqueada.** O S22 está com "mostrar conteúdo"
  (`lock_screen_allow_private_notifications=1`), e o `Notifier.kt` usa `VISIBILITY_PRIVATE`.
  Pelo comportamento documentado do Android, a versão neutra só vale com "ocultar conteúdo".
  Ainda não visto no aparelho. **Decisão do responsável: testar primeiro como está e, se
  vazar, trazer as opções antes de fechar a fase.**
- **Limite de teste ligado iguala todos os limites a 1 minuto.** O item "limite maior depois
  de estourar" precisa dos limites reais, com "Voltar aos limites reais".
- **M7 antes do M8:** o X precisa estar só na lista de risco no M7 e nas duas no M8.
- **"Zerar o estado de hoje" não mexe em notificações nem em check-ins**, e um recomeço já
  agendado pela reprovação continua agendado.
- **Instalar sempre com `npm run android:install`**, que tem limite de tempo. O `adb` travou
  duas vezes em 08/11 (AP3).
- **Subir o Metro depois do build** (AP5) e refazer o `adb reverse` depois de reinstalar.
- **Tarefas longas com vigia:** acusar saída parada e avisar o responsável.
- **Não gravar no banco do aparelho pelo `adb` sem avisar.** Desinstalar o app de
  desenvolvimento no Bloco 1 está previsto no roteiro, mas o responsável pediu para não
  fazer antes da retomada.
- O emulador `lab_android16` ainda não foi usado neste passo: conferir se o build roda nele.
- A DV2 continua aberta: levar a nota da recusa por tempo esgotado ao chat de planejamento.

---

## Regras do responsável para os testes no aparelho

- **Não gravar arquivos no banco do aparelho pelo `adb` sem avisar antes (08/11/2026).**
  Para preparar e limpar testes, preferir as ferramentas de teste do app (spec 03,
  seção 5.10), que podem ser adiantadas se for preciso. Ler o banco pelo `adb`
  continua permitido. Origem: "Cuidado: copiar o banco para o aparelho", no passo 4.

---

## Divergências a levar ao chat de planejamento

### DV1 · Docs 01, 02 e spec 01 citam o relatório v0.2 e não incorporam a D6 (01/11/2026)

- O relatório no repositório é a **v0.4 (31/10/2026)**, mantida por decisão do
  responsável em 01/11/2026. A cópia exportada do Doc de trabalho era a v0.2
  (24/09/2026).
- Os docs 01 e 02 (v0.4) e a spec 01 citam `relatorios/01-viabilidade-monitoramento.md`
  como **v0.2**.
- A v0.4 traz a **decisão D6 (25/10/2026)**: a primeira versão publicada sai
  **sem a VPN** (A6, A7 e A8 ficam para uma versão posterior). Os docs ainda
  seguem a direção de 24/09:
  - doc 01, risco R3: "submeter a VPN declarada, com uma variante de build sem
    VPN como plano B";
  - doc 02: "Variantes de build com e sem VPN" (Fase 2), "Se a VPN for recusada:
    avaliar recurso e, se preciso, publicar a variante sem VPN" e risco T9.
- A v0.4 também registra o **I-25 medido em app real** (o Nubank apaga a nossa
  sobreposição), que não aparece nos docs.
- **Status:** **resolvida em 01/11/2026** no chat de planejamento. Docs 01 e 02
  passaram à v0.5 e a spec 01 à v0.3, todos citando o relatório v0.4: a D6 está
  no doc 01 (seção 3.2) e no doc 02 (seção 3.4, build único sem VPN); não há
  variante de VPN, só a flag `features.domainMonitoring` (sempre `false`) e a
  verificação do manifesto contra `BIND_VPN_SERVICE`,
  `FOREGROUND_SERVICE_SYSTEM_EXEMPTED` e `HIDE_OVERLAY_WINDOWS` (spec 4.3).

### DV2 · Relatório 9.5 diz que a instalação por `adb` não é afetada (07/11/2026)

- O relatório v0.4 (seção 9.5), sobre a verificação de desenvolvedor do
  Android: "Instalação por adb não é afetada".
- No S22, em 07/11/2026, três instalações seguidas pelo `adb` foram recusadas
  pela verificação (`INSTALL_FAILED_VERIFICATION_FAILURE`, `[ADV]` no
  `logcat`): ver AP4.
- **Status:** aberta. A spec 03 (5.12) pede investigar o AP4 nesta fase; o
  resultado vai ao chat de planejamento para corrigir o relatório.

## Passo 1 · Preparação (01/11/2026)

### Versão do Expo: SDK 58

- `npm view expo dist-tags`: `latest` = **58.0.22** (31/10/2026). O SDK 58.0.0
  saiu em 29/09/2026. O protótipo usa o SDK 57 (`expo ~57.0.23`, RN 0.86.3).
- O template `blank-typescript@sdk-58` traz: `expo ~58.0.22`, `react-native
  0.88.1`, `react 19.3.0`, `typescript ~6.0.3`.
- Fonte: <https://expo.dev/changelog/sdk-58>. Atenção: durante a transição,
  `create-expo-app@latest` **sem** `--template` ainda cria um projeto SDK 57.

**Diferenças do SDK 58 relevantes para o módulo nativo (Fase 4):**

- **Expo Modules 2.0 em beta**: permite anotar classes Kotlin comuns em vez da
  DSL `ModuleDefinition`. A DSL usada no protótipo continua funcionando, e não
  há mudança incompatível listada para módulos Kotlin. Portar com a DSL e só
  avaliar a 2.0 quando sair do beta.
- **R8 ligado por padrão no build de release**
  (`android.enableMinifyInReleaseBuilds=true`). Código que use reflexão pode
  precisar de regras `keep`. Na Fase 4, testar o módulo num build **release**,
  não só no debug.
- `expo-modules-core` passa a vir com `.so` pré-compilados para as 4 ABIs
  (compilar do código-fonte só com `android.buildExpoModulesCoreFromSource`).
- Ferramentas de módulo compatíveis com o AGP 9.
- RN 0.87+: a API estrita de TypeScript é o padrão, e importações profundas de
  `react-native/Libraries/*` viram erro de tipo. `InteractionManager` foi
  removido.
- A Expo CLI define `NODE_ENV` conforme o comando, o que muda qual `.env` é
  carregado.
- `expo-sqlite`: suporte a libSQL removido (não usamos).
- `expo-router`: núcleo de navegação reescrito. Importações de
  `expo-router/react-navigation` e navegadores próprios podem quebrar, e
  `withLayoutContext` foi substituído por `integrateWithRouter`.

### Ambiente conferido

| Ferramenta | Versão | Observação |
|---|---|---|
| Node | 24.19.0 | O SDK 58 exige 22.13+, 24.3+ ou 26+ (sem versões ímpares) |
| npm | 11.17.0 | |
| JDK | Temurin 17.0.20 (`JAVA_HOME`) | |
| Android SDK | `C:\Users\User\AppData\Local\Android\Sdk` (`ANDROID_HOME`) | |

### Exclusão do `prototype/`

O `prototype/` tem o próprio `package.json` e o próprio `node_modules`. A
exclusão é explícita em cada ferramenta: `tsconfig.json` (`exclude`), ESLint
(`ignores`), Jest (`testPathIgnorePatterns` e `modulePathIgnorePatterns`) e
Metro (`resolver.blockList`). O `.gitignore` da raiz cobre o repositório
inteiro.

## Passo 2 · Projeto e variantes (01/11/2026)

### Como o projeto foi criado

`create-expo-app` não cria projeto em pasta com arquivos, e a raiz já tem
`docs/` e `prototype/`. O projeto foi gerado numa pasta temporária com
`npx create-expo-app@latest quedo --template blank-typescript@sdk-58 --no-install`,
e só `package.json` e `tsconfig.json` vieram para a raiz. `App.tsx`, `index.ts`,
`AGENTS.md`, `LICENSE` e os ícones com a marca do Expo ficaram de fora.

### Bibliotecas adicionadas

Todas pelo `npx expo install`, que escolhe as versões compatíveis com o SDK 58.

| Biblioteca | Versão | Código nativo | Por quê |
|---|---|---|---|
| `expo-router` | ~58.0.29 | sim | Navegação, prevista na stack (CLAUDE.md §6) |
| `react-native-screens`, `react-native-safe-area-context`, `expo-linking`, `expo-constants` | — | sim | Dependências obrigatórias do Expo Router, segundo a instalação manual em <https://docs.expo.dev/router/installation/>. O `expo-constants` também é como o JS lê a variante |
| `expo-dev-client` | ~58.0.18 | sim | Development build (CLAUDE.md §5, "nunca Expo Go"). Sem ele, o app pede `/index.bundle` e o Metro do Router não responde (P5 do protótipo) |
| `expo-status-bar` | ~58.0.4 | não | Já vem no template |

### Variantes (spec 4.2 e 4.3)

- `APP_ENV` (`development`, `preview` ou `production`) é lido no `app.config.ts`. Sem a variável, vale
  `development`; um valor inválido derruba a avaliação da config com erro
  explícito. Conferido com `npx expo config --type public`:

  | `APP_ENV` | nome | package | scheme |
  |---|---|---|---|
  | (vazio) | Quedo Dev | `br.com.quedo.app.dev` | `quedo-dev` |
  | `preview` | Quedo Preview | `br.com.quedo.app.preview` | `quedo-preview` |
  | `production` | Quedo | `br.com.quedo.app` | `quedo` |
  | `bogus` | erro: "APP_ENV inválido" | | |

- O JS lê a variante só por `src/config/variant.ts` (`variant.environment`,
  `variant.features.domainMonitoring`, sempre `false`). O valor chega por
  `expoConfig.extra.environment`.
- **Cuidado:** num build de desenvolvimento, a config vem do Metro. O ambiente
  mostrado é, portanto, o do processo do Metro, não o do build. Nos builds
  `preview` e `production`, a config fica embutida no momento do build.
- `allowBackup: false` já no `app.config.ts` (spec 4.6).
- `blockedPermissions`: `READ_EXTERNAL_STORAGE` e `WRITE_EXTERNAL_STORAGE`, que
  o template declara e o app não usa. Elas saem do manifesto com
  `tools:node="remove"`.
- `SYSTEM_ALERT_WINDOW` e `VIBRATE` vêm do template e ficaram. A sobreposição
  vai ser necessária na Fase 4.

### Ícone provisório

`scripts/generate-placeholder-icons.mjs` gera, só com o Node, um círculo claro
sobre fundo azul-acinzentado (`#3F5A66`): `icon.png` e as camadas do ícone
adaptativo (frente e monocromática). Não tem letra nem símbolo.

### Pendências que dependem do responsável

- **Splash:** o plugin `expo-splash-screen` não vem com o Expo e tem código
  nativo. Sem ele, o Android 12+ mostra o ícone do app sobre o fundo da janela
  na abertura, o que já é neutro. Instalar só com confirmação.
- **Tema escuro nativo:** o prebuild avisa que `userInterfaceStyle` no Android
  exige `expo-system-ui` (código nativo). Decidir no passo 5 (design system),
  junto com o V7.

### Verificação do manifesto (spec 4.3, V10)

`node scripts/check-manifest.js` confere os manifestos **mesclados** em
`android/app/build/intermediates`, que é o que vai no APK e inclui as
permissões das bibliotecas, contra `BIND_VPN_SERVICE` (inclusive um `<service>`
que a exija ou responda a `android.net.VpnService`),
`FOREGROUND_SERVICE_SYSTEM_EXEMPTED` e `HIDE_OVERLAY_WINDOWS`. Também aceita
caminhos como argumento. Controle positivo: contra o manifesto do módulo do
protótipo, acusa as três (código de saída 1). Sem build, sai com código 2.

### Primeiro build no S22 (critério do passo 2)

- `br.com.quedo.app.dev` instalado ao lado do protótipo (`com.norte.lab.dev`):
  saída de `adb shell pm list packages --user 0`.
- Metro: `Android Bundled 21404ms node_modules\expo-router\entry.js (1279
  modules)`. `topResumedActivity = br.com.quedo.app.dev/.MainActivity`.
- Captura de tela: "development" na tela, "Quedo Dev" e o ícone neutro no
  menu do dev client. A captura não foi versionada, porque a barra de status
  mostra notificações pessoais.
- `adb shell pm list packages` sem `--user 0` falha no S22 com "Shell does not
  have permission to access user 150" (perfil da Pasta Segura).

### Manifesto mesclado do build de desenvolvimento

`node scripts/check-manifest.js`: **OK** nos 3 manifestos mesclados do debug.
Permissões finais: `INTERNET`, `SYSTEM_ALERT_WINDOW`, `VIBRATE`,
`ACCESS_NETWORK_STATE`, `ACCESS_LOCAL_NETWORK`, `CHANGE_WIFI_MULTICAST_STATE`
e a `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` do próprio app. As duas de rede
local devem vir do dev client (descoberta do Metro na rede). Conferir no build
de produção (V10) que elas não vão junto.

### EAS

`eas.json` com os perfis `development` (apk, dev client), `preview` (apk) e
`production` (aab, `autoIncrement`), cada um com o seu `APP_ENV`. Usa
`appVersionSource: "remote"`. A versão atual do `eas-cli` é a 27.2.0.

**Projeto EAS (02/11/2026):** depois do login do responsável, rodei
`npx eas-cli@latest init --account luizperozzoferro --non-interactive`, que
criou `@luizperozzoferro/quedo` (<https://expo.dev/accounts/luizperozzoferro/projects/quedo>).
A conta também tem a organização `luizperozzoferros-team`; ficou a conta
pessoal, coerente com a conta de desenvolvedor como pessoa física. Com config
dinâmica, o `eas init` não grava sozinho: `owner` e `extra.eas.projectId`
foram postos à mão no `app.config.ts`. O ID não é segredo. Rodando de novo, o
`eas init` responde "Project already linked". O `eas build:configure
--platform android` aceitou o `eas.json` sem mudanças. Nenhum build na nuvem
foi rodado.

## Passo 3 · Qualidade (02/11/2026)

### Ferramentas

| Biblioteca | Versão | Por quê |
|---|---|---|
| `eslint` + `eslint-config-expo` | 9.39 / ~58.0.4 | Lint em formato flat, como no guia do Expo: <https://docs.expo.dev/guides/using-eslint/> |
| `prettier` + `eslint-config-prettier` + `eslint-plugin-prettier` | 3.9 / 10.1 / 5.5 | Formatação conferida pelo próprio lint (`prettier/prettier` como erro) |
| `jest` + `jest-expo` + `@types/jest` | 30.5 / ~58.0.13 / 30.0 | O `jest-expo` do SDK 58 exige Jest 30: <https://docs.expo.dev/develop/unit-testing/> |
| `@testing-library/react-native` | 14.1 | O guia pede a versão 14+ para testar o Expo Router. O `react-test-renderer` está obsoleto no React 19 |

Todas são só de desenvolvimento, sem código nativo.

### Configuração

- **Scripts:** `lint` (`expo lint`), `format`, `format:check`, `typecheck`
  (`tsc --noEmit`), `test` (`jest`) e `check:manifest`.
- **TypeScript:** `strict` e `noUncheckedIndexedAccess`. `types: ["jest",
  "node"]`, porque o TypeScript 6 não inclui mais os `@types` automaticamente.
- **Jest:** preset `jest-expo`, alias `@/` para `src/`
  (`moduleNameMapper`), `prototype/` e `android/` fora
  (`testPathIgnorePatterns` e `modulePathIgnorePatterns`).
  - O `jest.setup.ts` simula o `expo-constants` com `environment:
    'development'`, porque o `src/config/variant.ts` lança erro sem a config.
- **ESLint:** `globalIgnores` para `prototype/`, `android/`, `ios/`, `.expo/`,
  `dist/` e `coverage/`. Analisa 12 arquivos. Sonda: um arquivo com aspas
  duplas e sem ponto e vírgula deu 2 erros do `prettier/prettier`.
- **Prettier:** aspas simples, vírgula final e 100 colunas. O `.prettierignore`
  deixa de fora `docs/`, os `.md` e o `prototype/`.
- **Quebras de linha:** `.gitattributes` com `* text=auto eol=lf`. O git
  deste Windows usa `core.autocrlf=true` e converte para CRLF no checkout, e o
  Prettier acusaria todas as linhas. O `git add --renormalize .` não mudou
  conteúdo: o índice já estava em LF.
- **Node 24** fixado em `.nvmrc` (lido pelo CI) e em `engines` (`>=24.3 <25`,
  mínimo do SDK 58 na linha 24).
- **`react-dom` fixado em 19.3.0** por `overrides`. O `expo-router` traz
  componentes web (Radix) que pedem `react-dom`. O npm escolhia a 19.3.1, que
  exige `react` 19.3.1, e o SDK 58 fixa `react` 19.3.0
  (`expo/bundledNativeModules.json` indica `react-dom` 19.3.0). Sem o
  override, `npm install` de qualquer pacote novo falhava com `ERESOLVE`.
- **`expo install` com `-- --save-dev`** pôs 4 pacotes em `dependencies`. Eles
  foram movidos à mão para `devDependencies`.

### Testes

- `src/config/variant.test.ts`: os três ambientes; flag `domainMonitoring`
  sempre `false`; erro com config ausente ou inválida; leitura pelo
  `expo-constants` simulado.
- `scripts/check-manifest.test.ts`: `findForbidden` com um manifesto limpo
  (inclusive `SYSTEM_ALERT_WINDOW` e serviço `specialUse`, permitidos) e um com
  as três proibições, mais casos de `BIND_VPN_SERVICE` como `uses-permission`
  e de serviço que responde a `android.net.VpnService`.
- **Mutação de controle:** sem `HIDE_OVERLAY_WINDOWS` na lista, 1 teste falha.
  Restaurada a lista, os 4 passam.
- Resultado: `Test Suites: 2 passed`, `Tests: 14 passed`.

### CI

`.github/workflows/ci.yml` roda em todo push e pull request: `npm ci`, `lint`,
`format:check`, `typecheck` e `test --ci`. Usa `actions/checkout@v7` e
`actions/setup-node@v7` (versões mais recentes em 02/11/2026), com Node do
`.nvmrc` e cache do npm. Sem build nativo nesta fase.

### Ferramentas da máquina

- **GitHub CLI 2.103.3** instalado com `winget install --id GitHub.cli` e
  logado pelo responsável. Fica em `C:\Program Files\GitHub CLI\gh.exe`; shells
  abertos antes da instalação não o têm no `PATH`.

**CI no GitHub:** o PR #2 passou nas execuções de push e de pull request
(`gh run list`: `completed success`, cerca de 1m50s).

## Passo 4 · Internacionalização (02/11/2026)

### Bibliotecas

| Biblioteca | Versão | Código nativo | Por quê |
|---|---|---|---|
| `i18next` | ^26.7.1 | não | Prevista na stack (CLAUDE.md §6). Atualizada em 01/11/2026; aceita TypeScript 5 a 7 |
| `react-i18next` | ^17.1.11 | não | Prevista na stack. Exige `i18next` >= 26.2 |
| `expo-localization` | ~58.0.5 | sim | Prevista na stack: lê os idiomas do aparelho. Versão do SDK 58 pelo `expo install` |
| `eslint-plugin-i18next` | ^6.1.5 (dev) | não | Regra contra texto fixo em JSX. Atualizado em 06/2026. O alternativo `eslint-plugin-react-native` (`no-raw-text`) está sem atualização desde 12/2024 |

### Estrutura

- `src/i18n/pt-BR/{common,onboarding,tabs}.json`: um arquivo por
  funcionalidade (namespace). As chaves são em inglês; os textos, em português.
- `src/i18n/resources.ts`: recursos por idioma, `DEFAULT_LANGUAGE = 'pt-BR'`,
  `DEFAULT_NAMESPACE = 'common'`.
- `src/i18n/index.ts`: inicialização única, importada pelo `app/_layout.tsx`.
  É síncrona (`initAsync: false`), com os recursos embutidos.
- `src/i18n/language.ts`: `resolveLanguage(idiomas do aparelho)`. Escolhe o
  primeiro suportado (exato ou pelo idioma base); senão, pt-BR. Hoje o
  resultado é sempre pt-BR.
- `src/i18n/format.ts`: `formatDate`, `formatTime` e `formatNumber`, sempre no
  idioma ativo (`Intl`). Nenhuma tela chama `Intl` ou `toLocaleString` direto.
- `src/i18n/i18next.d.ts`: `CustomTypeOptions` com os recursos do pt-BR. Uma
  chave inexistente quebra o typecheck. Conferido: `t('foundation.dayz')` deu
  `Type '"foundation.dayz"' is not assignable`.

### Convenção de uso

- Cada componente declara o namespace: `const { t } = useTranslation('onboarding')`,
  com chaves sem prefixo (`t('welcome.title')`).
- O prefixo `ns:chave` funciona em tempo de execução, mas a tipagem do i18next
  26 recusa o prefixo em plurais e em algumas interpolações. Por isso, a forma
  com namespace no `useTranslation` é a padrão.
- Chaves sempre literais: o teste de chaves recusa `t(variavel)` e template
  com `${}`.
- **Plural com zero (decisão do responsável, 02/11/2026):** toda chave com
  contagem que pode ser zero tem a forma **`_zero`** além de `_one` e
  `_other`. Pelo CLDR, `Intl.PluralRules('pt-BR').select(0)` é `"one"`, então
  sem `_zero` o i18next escreve "0 dia". Conferido com `i18next` puro: sem
  `_zero`, `0 dia | 1 dia | 2 dias`; com `_zero`, `0 dias | 1 dia | 2 dias`.
  - O `keys.test.ts` **falha** se houver plural sem `_zero`. A única saída é
    listar a chave em `PLURALS_WITHOUT_ZERO`, para contagens que nunca chegam
    a zero. A falha, em vez de aviso no console, faz de cada exceção uma
    decisão registrada no código.
  - Mutação de controle: sem `days_zero`, falham o teste de plurais e o
    "0 dias" do componente.

### Regra de lint contra texto fixo (spec 4.5)

`i18next/no-literal-string` como **erro**, modo `jsx-only`, com
`should-validate-template`. A checagem de atributos fica restrita a
`accessibilityLabel`, `accessibilityHint`, `aria-label`, `placeholder`,
`title`, `label` e `alt`. Arquivos de teste ficam de fora.

Testado com um arquivo de sonda (removido):

| Caso | `jsx-text-only` (padrão) | Configuração adotada |
|---|---|---|
| `<Text>Texto fixo</Text>` | erro | erro |
| `<Text>{'literal'}</Text>` | passa | erro |
| `` <Text>{`template`}</Text> `` | passa | erro |
| `'a' + 'b'` em JSX | passa | erro |
| `accessibilityLabel="…"`, `placeholder="…"` | passa | erro |
| `testID`, `nativeID`, `style` | passa | passa |
| `{label}` (variável) | passa | passa |

O modo `jsx-only` sem a restrição de atributos também acusava `testID`.

### Textos fora do JSX (pedido do responsável para o passo 6)

A regra do i18next só enxerga JSX. Opções de navegação (`options={{ title }}`),
`Alert.alert` e conteúdo de notificação também são texto visível. Em
`eslint.config.js`, `no-restricted-syntax` (regra nativa do ESLint, sem
dependência nova) dá **erro** para:

- texto literal ou template como valor das propriedades `title`,
  `headerTitle`, `headerBackTitle`, `tabBarLabel`, `tabBarAccessibilityLabel`,
  `drawerLabel`, `accessibilityLabel`, `accessibilityHint`, `placeholder`,
  `label`, `text`, `message`, `description`, `subtitle` e `body`, em
  **qualquer objeto**;
- argumentos literais ou template de `Alert.alert`, `Alert.prompt` e
  `ToastAndroid.show*`.

Sonda (removida): acusou `Alert.alert('…', `…`, [{ text: 'OK' }])`,
`ToastAndroid.show('…')`, `{ title: 'Lembrete', body: `Hora de ${…}` }` e
`options={{ title: 'Início', tabBarLabel: 'Início' }}`. Deixou passar
`testID`, `variant`, `channelId`, `href`, `headerShown` e valores vindos do
`t()`. O projeto inteiro passou sem falso positivo. A config do Expo não usa
`no-restricted-syntax`, então nada dela foi substituído.

**Cuidados que o lint não cobre (revisar à mão):**

- Texto guardado numa constante e passado depois:
  `const msg = 'Olá'; Alert.alert(msg)`. A regra só vê o literal no lugar de
  uso.
- Propriedades de texto com nomes fora da lista. Ao usar uma API nova que
  mostra texto, acrescentar a propriedade em `TEXT_PROPERTIES`.
- Um nome da lista usado para algo técnico, com valor literal (ex.:
  `{ label: 'debug' }` num log). Nesse caso, desligar a regra na linha
  (`eslint-disable-next-line no-restricted-syntax`) com comentário dizendo o
  porquê.
- **Textos no Kotlin (Fase 4):** notificações e a tela de interrupção montadas
  no nativo não passam pelo ESLint. Elas devem receber o texto já traduzido
  do JS ou usar `strings.xml`, com a mesma discrição da tela bloqueada
  (CLAUDE.md §9).

### Testes

- `keys.test.ts`: varre `app/` e `src/` e confere que **toda chave usada
  existe no pt-BR** (texto ou plural `_one`/`_other`), que a varredura não está
  vazia e que não há chave dinâmica. Inclui testes da própria varredura:
  namespace do `useTranslation`, prefixo explícito, comentários ignorados e
  `format(`/`i18n.t(` não confundidos com `t(`.
  - Mutação de controle: com `t('foundation.titel')` na tela, 2 testes falham
    e apontam `app/index.tsx: common:foundation.titel`.
- `language.test.ts`: pt-BR, pt-PT pelo idioma base, e idiomas não suportados
  caindo no pt-BR.
- `format.test.ts`: data por extenso (`2 de março de 2026`), `02/03/2026`,
  `14:05`, `1.234,5`, `26%` e `en-US` explícito.
- `i18n.test.tsx`: inicialização síncrona em pt-BR, interpolação, outro
  namespace (`tabs:home`) e plural num componente renderizado (`1 dia`,
  `3 dias`).
- Resultado: 6 suítes, 36 testes passando (com os de plural no zero). Lint sem avisos.
- `import/no-named-as-default-member` acusava `i18n.use(...)` e `i18n.t(...)`.
  É um falso positivo com a instância padrão do i18next. No `index.ts`, a regra
  foi desligada só naquela linha, com comentário; no teste, foi usado o `t`
  importado pelo nome.

### No aparelho (S22)

O `expo-localization` tem código nativo, então foi preciso rodar o prebuild e
reinstalar. Metro: `Android Bundled ... (1316 modules)`. Com o app aberto, a
captura de tela mostra, nesta ordem: "Quedo em construção", "Ambiente:
development", "Hoje é 2 de novembro de 2026", "Exemplo de número: 1.234,5", "1
dia" e "2 dias". A interpolação, a data e o número em pt-BR e o plural
(`Intl.PluralRules`) funcionam no Hermes do aparelho, sem polyfill. O
`logcat` (`ReactNativeJS`) não registrou erro nem aviso. A captura não foi
versionada, porque a barra de status mostra notificações pessoais.

## Passo 5 · Design system (02/11/2026)

### Bibliotecas

| Biblioteca | Versão | Código nativo | Por quê |
|---|---|---|---|
| `expo-system-ui` | ~58.0.7 | sim | **Aprovado pelo responsável em 02/11/2026.** Faz o `userInterfaceStyle: 'automatic'` valer no Android (o prebuild avisava que ele era ignorado sem esta biblioteca) e permite pintar o fundo nativo da janela no tema (`SystemUI.setBackgroundColorAsync`). Plugin `expo-system-ui` registrado no `app.config.ts`, como pede <https://docs.expo.dev/versions/latest/sdk/system-ui/> |

Os componentes não usam nenhuma outra biblioteca nova. A área segura vem do
`react-native-safe-area-context`, que já veio com o Expo Router.

**Ícones da barra de abas (spec 4.9) ficam para o passo 6.** No SDK 58, o
`@expo/vector-icons` não vem mais junto com o `expo`: não está no
`node_modules`, e o `bundledNativeModules.json` indica `^15.0.2`. É só
JavaScript, e as fontes de ícone carregam pelo `expo-font`, que já vem com o
`expo`. Decidir e instalar com as abas.

### Tokens (`src/ui/tokens/`)

- **Cores** (`colors.ts`): paletas `light` e `dark` provisórias e neutras,
  derivadas do azul-acinzentado do ícone. Os nomes são semânticos
  (`background`, `surface`, `surfaceMuted`, `text`, `textMuted`, `primary`,
  `onPrimary`, `divider`, `outline`, `danger`, `onDanger`); nenhum componente
  usa hexadecimal direto.
- **Contraste** (`contrast.ts`): razão WCAG 2.x. O teste confere 14 pares em
  cada tema (eram 11; os 3 últimos da tabela entraram no passo 6, a pedido do
  responsável): texto com 4,5:1; contorno de controle com 3:1. Valores:

  | Par | Claro | Escuro |
  |---|---|---|
  | text / background | 15,3 | 15,6 |
  | text / surfaceMuted | 13,8 | 11,4 |
  | textMuted / surface | 7,0 | 7,5 |
  | primary / background (botão de texto) | 7,2 | 9,4 |
  | onPrimary / primary (botão principal) | 7,8 | 9,4 |
  | onDanger / danger | 6,9 | 7,7 |
  | outline / surface (botão secundário) | 4,1 | 5,0 |
  | textMuted / surfaceMuted | 5,9 | 6,2 |
  | danger / background (texto de erro) | 6,4 | 7,7 |
  | danger / surface | 6,9 | 6,9 |

  **Cuidado (responsável, 02/11/2026):** todo par de cores novo usado por um
  componente entra na lista `PAIRS` do `contrast.test.ts`.

- **Tipografia**: fonte do sistema; variantes `display`, `title`, `heading`,
  `body`, `bodyStrong`, `caption` e `label`. Nenhum componente desliga o
  `allowFontScaling` nem usa `maxFontSizeMultiplier`, então o texto acompanha
  a fonte do sistema (V8).
- **Espaços** (escala de 4 dp), **raios** e **sombras** (`boxShadow`, do RN
  0.76+; mais forte no escuro). `MIN_TOUCH_TARGET = 48`.

### Tema (`src/ui/theme.ts`)

`getTheme(scheme)` é puro e `useTheme()` segue o `useColorScheme()` do
sistema. No layout raiz:
- `SystemUI.setBackgroundColorAsync` pinta o fundo nativo da janela;
- `contentStyle` do Stack usa o fundo do tema;
- a barra de status inverte a cor dos ícones no escuro.

### Componentes (`src/ui/components/`)

| Componente | O que faz | Acessibilidade |
|---|---|---|
| `Screen` | Fundo do tema, área segura (`edges`) e rolagem (padrão ligado, para fonte grande não cortar texto) | — |
| `Text` | Variante tipográfica e cor do tema | `display`, `title` e `heading` viram `accessibilityRole="header"` |
| `Button` | `primary`, `secondary` (com contorno) e `text` | Papel de botão, rótulo, estado `disabled`, mínimo de 48×48 dp |
| `Card` | Superfície com raio e sombra | — |
| `EmptyState` | Título, descrição e ação opcional | Título como cabeçalho |
| `ListItem` | Título, subtítulo, elemento à direita e `onPress` opcional | Mínimo de 48 dp; com `onPress`, botão que lê "título, subtítulo" |

Os textos chegam prontos pelas props (`label`, `title`, `description`), já
traduzidos. As regras de lint do passo 4 acusam literais nesses atributos e
propriedades.

### Lint: falso positivo do token de cor

O token `text: '#13212A'` caiu na regra de texto fora do JSX (propriedade
`text`). O seletor passou a ignorar strings que são só uma cor hexadecimal
(`'#RGB'` a `'#RRGGBBAA'`). Sonda: `text: '#FFF'` passa; `title: 'Olá'` e
`body: '#cafe é bom'` continuam dando erro.

### Testes

- `contrast.test.ts`: 22 pares da paleta (11 por tema), mais preto e branco
  (21:1) e simetria.
- `components.test.tsx`:
  - botão chama `onPress`; desabilitado não chama e anuncia o estado;
  - 48×48 dp nas três variantes;
  - cores do tema; variante e cor do `Text`; títulos como cabeçalho;
  - fonte do sistema não desligada;
  - `ListItem` com e sem `onPress`; `EmptyState` com e sem ação;
  - `Card` e `Screen` com e sem rolagem.
- `theme.test.tsx`: com o sistema simulado no escuro, o botão usa
  `colors.dark`. Mutação de controle: com `useTheme` sempre claro, o teste
  falha.
- A Testing Library 14 não tem mais `UNSAFE_getByType`. A rolagem é
  conferida procurando `RCTScrollView` no `toJSON()`.
- Total: 78 testes.

### No aparelho (S22)

- O prebuild gravou
  `expo_system_ui_user_interface_style = automatic` no `strings.xml`: o plugin
  está agindo.
- Metro: `Android Bundled ... (1328 modules)`.
- O S22 estava no modo escuro (`adb shell cmd uimode night` → `Night mode:
  yes`), e a tela provisória apareceu toda no tema escuro:
  - fundo `#0E1518`, cartões em `surface`, barra de status com ícones claros;
  - botões principal, secundário (com contorno), de texto e desabilitado;
  - item de lista e estado vazio;
  - plural "0 dias · 1 dia · 2 dias".
- **Modo claro e fonte no máximo: conferidos pelo responsável no S22 em
  02/11/2026** ("Conferi, está ok"), na tela provisória com todos os
  componentes. Não alterei configurações do aparelho. O V7 e o V8 completos
  continuam no roteiro do passo 10, já com as telas reais da navegação.

### Cuidado para a Fase 3: teclado na `Screen`

**Responsável, 02/11/2026.** Quando entrar o campo de texto da motivação
pessoal (onboarding, Fase 3), a `Screen` precisa tratar o teclado: o campo e o
botão "Continuar" não podem ficar escondidos atrás dele.
- Avaliar o `KeyboardAvoidingView` do React Native e o comportamento do
  Android 15+ (o app desenha de ponta a ponta, e o redimensionamento da janela
  pelo teclado mudou).
- Conferir no S22 com a fonte no máximo.
- Ao tocar fora do campo, o teclado deve fechar
  (`keyboardShouldPersistTaps="handled"` no `ScrollView`).

## Passo 6 · Navegação (02/11/2026)

### Ícones das abas: `expo-symbols` (decisão do responsável)

O responsável pediu "a opção oficial do Expo, sem código nativo novo, com
ícones genéricos e neutros". Opções levantadas, abrindo cada pacote
(`npm pack --dry-run`):

| Opção | Oficial Expo | Código nativo no Android | Situação |
|---|---|---|---|
| **`expo-symbols` ~58.0.4** (escolhida) | sim, listada no SDK 58 | **nenhum**: só tem Swift para iOS; no Android desenha Material Symbols por uma fonte do `expo-font` | Atual. Empacota só o peso regular (~0,8 MB); `symbols.json` com os nomes (~100 KB) |
| `@expo/vector-icons` ^15 | sim | nenhum (as fontes vão pelo `expo-font`) | **O guia de ícones do Expo diz que será descontinuado e não é recomendado** |
| `@react-native-vector-icons/*` 14 | não (comunidade) | sim: pacote Kotlin por família de ícones | Descartada |

- Conferido com `expo-modules-autolinking resolve --platform android`: o
  `expo-symbols` **não entra** no build nativo do Android.
- Ícones: Início `home`, Estatísticas `bar_chart`, Progresso `flag`, Perfil
  `person` (no iOS: `house`, `chart.bar`, `flag` e `person`). Cor do tema:
  `primary` ativo e `textMuted` inativo.

### `expo-asset` instalado na raiz

No preset Android do Jest, o `expo-symbols` carrega o `expo-font`, que não
achava o `expo-asset`. O npm tinha deixado o `expo-asset` aninhado em
`node_modules/expo/node_modules`. O Metro no aparelho cairia no mesmo erro ao
abrir as abas. Solução: `npx expo install expo-asset` (~58.0.19, a versão
indicada pelo SDK). O código nativo dele **já estava** no app, como dependência
do `expo` (o autolinking já o listava), então não é código nativo novo.

### Rotas (`app/`)

- `_layout.tsx`: `Stack.Protected` (com `redirectTo`, do SDK 58).
  - Sem onboarding concluído, só o grupo `(onboarding)`; tentar `/stats` ou
    `/about` leva a `/welcome`.
  - Concluído, só `(tabs)` e `about`; tentar `/welcome` leva a `/`.
  - A troca apaga o histórico, então não se volta ao onboarding pelo "voltar".
- `(onboarding)/`: `welcome`, `compulsions`, `setup`, `triggers`,
  `motivation`, `permissions` e `summary`, na ordem do doc 01 (§4.2).
  - Cada tela usa `OnboardingStepScreen`, com título, texto provisório,
    "Continuar" e "Voltar".
  - A última grava "concluído" e as rotas protegidas levam às abas.
- Voltar do Android: na primeira tela, `BackHandler` + `Alert.alert`
  confirmam ("Sair do app?", "Continuar aqui"/"Sair"); nas demais, volta uma
  tela. O botão "Voltar" da primeira tela também confirma.
- `(tabs)/`: `index` (Início), `stats`, `progress` e `profile`, com título e
  estado vazio. O Perfil tem "Sobre o app" e, **só em `development`**,
  "Refazer onboarding", que zera a flag.
- `about.tsx`: provisória até o passo 9.
- Namespace novo de textos: `about`. As chaves provisórias `foundation.*`
  saíram; o teste do i18n usa um pacote de textos próprio para plural e
  interpolação.

### Estado do onboarding: em memória até o passo 7

`src/features/onboarding/onboardingStatus.ts` (`isCompleted`, `setCompleted`
e `subscribe`, lidos com `useSyncExternalStore`). Por enquanto o estado fica em
memória. **O V4 (fechar e reabrir direto no Início) só passa no passo 7**,
quando esta interface passar a ler e gravar `settings.onboarding_completed`.

### Rotas tipadas no typecheck

O `.expo/types/router.d.ts` só é regerado quando o Metro sobe. Com rotas
novas, o `tsc` acusava `/about` e `/welcome` como inválidas. O guia de rotas
tipadas manda rodar `npx expo customize tsconfig.json` antes do `tsc`, inclusive
no CI. Script `typegen` criado, e `typecheck` passou a ser
`npm run typegen && tsc --noEmit`. O `tsconfig.json` não muda.

### Testes da navegação (`__tests__/navigation.test.tsx`)

`renderRouter('./app')` do `expo-router/testing-library`, sobre as **rotas
reais**. Cobre:
- abre em `/welcome` sem onboarding concluído; link direto para as abas é
  barrado;
- as 7 telas em ordem, voltar duas e avançar de novo (V3);
- a última leva a `/` sem volta (V4, parte da navegação);
- "Voltar" na primeira tela pede confirmação;
- com o onboarding concluído: abre no Início e barra `/welcome`; as 4 abas em
  ordem e a troca entre elas (V5); Perfil leva a `/about`; "Refazer
  onboarding" volta às boas-vindas (V6).

Mutação de controle: com a proteção das abas desligada (`guard={true}`), 5
testes falham.

**Problemas encontrados nos testes:**
- O caminho deve ser conferido com `waitFor`, porque a navegação é
  assíncrona. Os toques usam `findByRole`.
- `act(...)` sem `await` no `beforeEach` estragava o ambiente dos testes
  seguintes (o caminho ficava em `/`). Entre testes não há tela montada, então
  o estado muda direto, sem `act`.
- `userEvent` vem de `@testing-library/react-native`: o
  `expo-router/testing-library` só o exporta como tipo.
- **Preset do Jest trocado para `jest-expo/android`.** O padrão simula iOS.
  No iOS, a barra de abas recebe papel `button` e um rótulo em inglês gerado
  pela biblioteca ("Início, tab, 1 of 4"). No Android, recebe papel `tab` e o
  nome vem do próprio texto. Os testes passam a simular a plataforma-alvo.
- Total: 10 suítes, 94 testes, sem aviso no console.

### Pontos para a Fase 3 (responsável, 02/11/2026)

1. **Salvar a etapa e as respostas do onboarding.** O alerta de saída diz "Você
   pode continuar a configuração depois", mas hoje o progresso não é
   guardado: ao reabrir, tudo recomeça nas boas-vindas. Avaliar gravar no
   banco a etapa atual e as respostas já dadas, e retomar dali, ou ajustar o
   texto do alerta.
2. **Esconder o botão "Voltar" na primeira tela do onboarding.** Fica só a
   confirmação no Voltar do Android (`BackHandler`). Ajustar o teste "Voltar
   na primeira tela pede confirmação" para usar o Voltar do Android em vez do
   botão.

### Cuidado para a Fase 10 (iOS)

A barra de abas do Expo Router gera no iOS o rótulo de acessibilidade em
inglês `"<label>, tab, N of M"` quando `tabBarAccessibilityLabel` não é
definido (`BottomTabBar.js`). Na Fase 10, definir
`tabBarAccessibilityLabel` com `t()` em cada aba. A regra de lint já exige que
o valor venha do `t()`.

### No aparelho (S22)

Só JavaScript mudou para o Android, então não houve recompilação: Metro com
`--clear` e `Android Bundled ... (1366 modules)`. Pelo `adb` (toques só dentro
do app):
- abriu em "Boas-vindas" (tema claro), com "Continuar" e "Voltar";
- 7 toques em "Continuar" levaram ao Início, com a barra de 4 abas e ícones
  Material Symbols;
- Perfil → "Refazer onboarding" voltou a "Boas-vindas";
- o Voltar do Android abriu "Sair do app?" ("Você pode continuar a
  configuração depois.", "CONTINUAR AQUI"/"SAIR"); "Continuar aqui" manteve o
  app aberto;
- `logcat` (`ReactNativeJS`) sem aviso nem erro durante o percurso.

## Passo 7 · Banco local (02/11/2026)

### Bibliotecas

| Biblioteca | Versão | Código nativo | Por quê |
|---|---|---|---|
| `expo-sqlite` | ~58.0.15 | sim | Prevista na stack (CLAUDE.md §6); versão do SDK 58 |
| `drizzle-orm` | ^0.45.4 | não | **Decisão do responsável (01/11/2026).** ORM leve, com esquema em TypeScript e tipos inferidos |
| `drizzle-kit` (dev) | ^0.31.11 | não | Gera as migrações SQL a partir do esquema |
| `babel-plugin-inline-import` (dev) | ^3.0.0 | não | Embute os `.sql` no bundle, como pede o guia do Drizzle para Expo |
| `sql.js` + `@types/sql.js` (dev) | ^1.15.2 | não | SQLite em WebAssembly para os testes no Node, sem compilar nada nativo (o `better-sqlite3` exigiria node-gyp no Windows) |
| `babel-preset-expo` (dev) | ~58.0.23 | não | Exigido na raiz pelo `babel.config.js` novo. Mesma versão que o `expo` usa; o npm o deixava aninhado em `node_modules/expo` |

- **Versão do Drizzle:** a página do Drizzle para Expo usa `drizzle-orm@rc`
  (1.0.0-rc.5). Ficou a **estável** 0.45.4 (`latest` no npm). A API de
  migrações para Expo (`drizzle/migrations.js` + `migrate`) é a mesma. Avaliar
  a 1.0 quando sair do rc.
- Guia: <https://orm.drizzle.team/docs/connect-expo-sqlite>.

### Estrutura

- `drizzle.config.ts`: `dialect: 'sqlite'`, `driver: 'expo'`, esquema em
  `src/data/schema/index.ts`, saída em `drizzle/`.
- `babel.config.js` (`babel-preset-expo` + `inline-import` para `.sql`) e
  `metro.config.js` com `sourceExts.push('sql')`.
- `src/domain/compulsion.ts`: enums das compulsões, mecânicas e gatilhos,
  puros. O esquema os usa nas colunas e nas restrições `CHECK`.
- `src/data/schema/`: as 5 tabelas da spec 4.6, em inglês e `snake_case`:
  - datas em milissegundos (`timestamp_ms`);
  - `settings` com uma linha só (`CHECK id = 1`);
  - `UNIQUE` em `user_compulsions.type` e em (`compulsion_id`,
    `package_name`) de `monitored_apps`;
  - `CHECK` em todos os enums, para o banco também recusar valores fora da
    lista;
  - cascata nas chaves estrangeiras.
- `drizzle/0000_initial_schema.sql`: a "migração 001" da spec (o Drizzle
  numera a partir de 0000). Gerar a próxima com `npm run db:generate`.
- `src/data/repositories.ts`: interfaces explícitas (`SettingsRepository`,
  `CompulsionRepository`, `MonitoredAppRepository`, `TriggerRepository`,
  `MotivationRepository`) e `deleteAllData()`.
  - API **síncrona** do Drizzle, comum ao `expo-sqlite` e ao `sql.js`.
  - Tipo comum: `AppDatabase = BaseSQLiteDatabase<'sync', unknown, schema>`.
  - `declaredConsumption` só é gravado em app de risco.
- `src/data/migrations.ts`: `runMigrations(db)` usa o `migrate` do Drizzle
  para Expo. Ele só depende do dialeto e da sessão, então o mesmo código roda
  no app e nos testes.
- `src/data/bootstrap.ts` (só no app), em `initializeDatabase()`:
  - abre `app.db`, nome neutro, no armazenamento privado;
  - liga `PRAGMA foreign_keys = ON`;
  - aplica as migrações e conecta a flag do onboarding ao banco;
  - `getRepositories()` dá acesso aos repositórios depois disso (lança erro
    se o banco ainda não foi aberto).
- O layout raiz só desenha a navegação com o banco pronto (sem piscar o
  onboarding antes das abas). Se a abertura ou as migrações falharem, mostra
  "Não foi possível abrir seus dados" (texto do i18n). O erro técnico vai
  para o console, sem dados do usuário.
- **Abertura dentro do tratamento de erro (pedido do responsável,
  02/11/2026, feito no início do passo 8):** na primeira versão, o
  `openDatabaseSync` e o `PRAGMA` rodavam na importação do módulo. Uma falha
  ali (arquivo corrompido, disco cheio) lançaria erro antes do React montar e
  fecharia o app. Agora rodam dentro de `initializeDatabase()`, no mesmo
  `catch` das migrações. Testado em `bootstrap.test.ts` (falha na abertura,
  no `PRAGMA` e nas migrações → tela de erro; sucesso → flag ligada ao banco).
  Mutação de controle: com a abertura de volta na importação, a suíte inteira
  quebra ao carregar.
- `onboardingStatus.connect(storage)`: a flag é lida do banco na abertura e
  gravada a cada mudança. A gravação vem **antes** de mudar a tela: se falhar,
  a navegação não muda.
- O banco fica fora do backup do sistema (`allowBackup: false`, desde o
  passo 2).

### Testes (Jest + sql.js)

- `migrations.test.ts`:
  - o `drizzle/migrations.js` embutido tem todas as migrações do índice;
  - a 001 cria as 5 tabelas;
  - rodar de novo não reaplica;
  - **duas migrações sobre um banco com dados**: aplica só a nova e preserva
    a flag e a motivação;
  - banco novo com as duas, em ordem: a 002 de teste altera uma tabela da 001.
- Restrições: o banco recusa tipo, situação e gatilho fora da lista, uma
  segunda linha em `settings` e app de compulsão inexistente.
- `repositories.test.ts`:
  - valores padrão de `settings`; flag e idade;
  - compulsões (limite nulo na abstinência; sem duplicar o tipo);
  - "consumo declarado" só em app de risco; cascata de apps e gatilhos;
  - motivação substituída; `deleteAllData()`;
  - flag do onboarding ligada ao banco, inclusive a falha de gravação.
- Nos testes, as migrações são lidas **do disco**. O cache do Jest não
  percebe mudança no `.sql` embutido pelo Babel quando o `migrations.js` não
  muda. O teste "migrations.js tem todas as migrações" garante que o arquivo
  embutido no app não fique para trás.
- Mutação de controle: com `PRAGMA foreign_keys = OFF`, falham o teste de
  cascata e o de chave estrangeira.
- Navegação: o `bootstrap` é simulado (o `expo-sqlite` nativo não roda no
  Jest). Dois testes novos: nada aparece enquanto as migrações rodam, e a
  tela de erro aparece se elas falharem.
- Total: 12 suítes, 116 testes.

### No aparelho (S22): V4 e V11

O `expo-sqlite` exigiu prebuild e recompilação (12m37s). O `adb` travou de
novo antes da instalação (AP3); a solução foi reiniciá-lo e usar
`adb install -r`. Para ler o banco do aparelho:
`adb exec-out run-as br.com.quedo.app.dev cat files/SQLite/app.db > app.db`
(funciona só no build de desenvolvimento). Depois, um script com `sql.js` lê
só estrutura e flags.

1. Primeira abertura: o banco foi criado em `files/SQLite/app.db` e o app
   abriu em "Boas-vindas".
2. Onboarding concluído pelos 7 "Continuar".
3. **V4:** `am force-stop` e reabertura → **abriu direto no Início**. No
   banco: 1 migração aplicada e `settings` = `[1, 1, 6]` (onboarding
   concluído).
4. **V11:** gerada uma migração 002 de teste (coluna `probe` em
   `motivation`, só `ALTER TABLE`), e o app reaberto com o JavaScript novo
   sobre o banco existente. **O app abriu no Início, sem tela de erro e sem
   erro no `logcat`.** No banco: **2 migrações aplicadas**, coluna `probe`
   presente e `settings` = `[1, 1, 6]` (dados preservados).
5. A 002 foi descartada: `git checkout -- src/data/schema/index.ts drizzle`,
   `git clean -f drizzle`, e o `drizzle-kit generate` respondeu "No schema
   changes". Os dados do **app de desenvolvimento** foram limpos
   (`adb shell pm clear br.com.quedo.app.dev`), porque o banco dele ficou com
   a coluna de teste. Reaberto, o app recriou o banco só com a 001 e o
   onboarding pendente.

**Os "relatos antigos de falha no Android com mais de uma migração" (spec
4.6) não se confirmaram** com `drizzle-orm` 0.45.4 e `expo-sqlite` 58.

### Cuidados

- `__drizzle_migrations.id` fica nulo no SQLite (a coluna é `SERIAL`, que o
  SQLite não autoincrementa). O controle é pelo `created_at`, que é o `when`
  do índice. Não depender do `id`.
- Uma migração de teste aplicada num aparelho e depois descartada deixa o
  banco desse aparelho fora do esquema. Sempre limpar os dados do app de
  desenvolvimento depois (`pm clear`).
- Depois de `npm run db:generate`, rodar o app e os testes. O Jest lê os
  `.sql` do disco; o Metro reconstrói o bundle porque o `migrations.js` muda.

### Pontos para as próximas fases (responsável, 02/11/2026)

1. **Fase 3 · "Apagar meus dados" também zera o onboarding.** O
   `deleteAllData()` apaga as tabelas, mas o `onboardingStatus` fica em
   memória com `completed = true`, e o app continuaria nas abas. A ação
   precisa chamar `onboardingStatus.setCompleted(false)` (que grava no banco
   e troca a navegação), voltando às boas-vindas. Testar as duas coisas: banco
   vazio e tela de boas-vindas.
2. **Fase 7 · decisão pendente: criptografar o banco ou não.** Opções:
   - **SQLCipher:** o `expo-sqlite` tem a opção `useSQLCipher` no plugin de
     configuração. Protege o arquivo mesmo com acesso de root ou de backup de
     fábrica. Custos: biblioteca nativa maior, guardar a chave (Android
     Keystore, via `expo-secure-store`), migração do banco já existente nos
     aparelhos e o que fazer se a chave se perder;
   - **proteção do Android:** o banco já fica no armazenamento privado do
     app, inacessível a outros apps, com a criptografia de disco do sistema e
     fora do backup (`allowBackup: false`).
   A decisão é do chat de planejamento.

## Passo 8 · Domínio e interface de monitoramento (02/11/2026)

Nenhuma biblioteca nova.

### Domínio (`src/domain/`)

- `compulsion.ts`: `Mechanic` (`abstinence` | `moderation`) e
  `COMPULSION_DEFINITIONS`, com a mecânica e os papéis de app permitidos:
  pornografia → abstinência, só `risk`; vídeos curtos → moderação, só
  `short_video`. Helpers `getCompulsionDefinition` e `isAppRoleAllowed`.
  **Para a Fase 3:** usar `isAppRoleAllowed` ao gravar apps monitorados (o
  repositório ainda não confere o papel).
- `day.ts`, a borda do dia:
  - `startOfDay`, `startOfNextDay`, `getDayBounds` (intervalo `[start, end)`),
    `isSameDay`, `toDayKey` (`AAAA-MM-DD`) e `calendarDaysBetween`;
  - usa o horário local do `Date`, que segue o fuso do aparelho;
  - o dia seguinte vem do calendário, nunca de "+24 h": com horário de verão
    o dia tem 23 ou 25 horas.
- Nada de streak, alerta ou reprovação do dia (spec 4.7).

### Fuso fixo nos testes

- Trocar `process.env.TZ` dentro de um teste **não tem efeito** no Jest
  (testado). O `jest.global-setup.js` fixa `America/Sao_Paulo` antes dos
  workers, então o resultado é o mesmo no computador e no CI (que roda em
  UTC). Conferido com `TZ=UTC npx jest src/domain/day.test.ts`.
- São Paulo teve horário de verão até 2019, **com a troca à meia-noite**, o
  caso mais difícil:
  - 04/11/2018: a meia-noite não existiu; o dia começou à 01:00 e teve 23 h;
  - 16/02/2019: a hora 23:00–24:00 se repetiu; o dia teve 25 h.
- Um teste confere o fuso e falha se o global setup não for aplicado.
- Mutação de controle: com o dia seguinte calculado como "início + 24 h",
  falham os testes de 23 e 25 horas.

### Cuidado para a Fase 4

O JS do app roda no Hermes, e o módulo Kotlin calcula a própria borda do dia
(correção I-4). Conferir no aparelho que os dois concordam, e que o Hermes
resolve a meia-noite inexistente como o motor V8 do Node, onde rodam os testes
(para o primeiro instante do dia).
Hoje o Brasil não tem horário de verão, mas o app deve funcionar se voltar.

### Interface de monitoramento (`src/monitoring/`)

- `types.ts`: `MonitoringModule`, baseada na spec 00 §5.2 e no relatório §7:
  - permissões `usageAccess`, `notifications` e `overlay` (sem VPN, D6);
    `overlay` é `unsupported` no iOS;
  - **seleção opaca:** `TargetId` é uma string com marca de tipo; no Android
    é o pacote, no iOS será o token da Apple. `listTargets()` (lista
    própria, Android) e `pickTargets()` (seletor da Apple, iOS); cada uma
    responde `unsupported` na outra plataforma. O nome do app é opcional
    (`label`, nulo no iOS);
  - limite por **regras** (`UsageRule`): apps, minutos por dia e se mostra
    tela de interrupção. Uma regra por app ou uma para vários: quem monta
    decide. **Resolvido no doc 01 v0.6 (02/11/2026):** na Fase 4, vídeos
    curtos vira **uma regra com todos os apps escolhidos** (limite somado) e
    cada app de risco da pornografia, **uma regra própria** de 10 minutos;
  - `getUsageToday()` é `unsupported` no iOS;
  - `startDomainWatch`/`stopDomainWatch` respondem `unsupported` (flag
    `domainMonitoring` desligada). O nome é neutro de propósito;
  - log de eventos (`limit_reached`, `notification_sent`,
    `interruption_shown`, `permission_lost`) lido por `getEvents()`;
  - `MonitoringError` com `code` (`permission_required`, `invalid_config`)
    para erros explícitos.
- `FakeMonitoringModule`: tudo em memória, com `platform` `android` ou `ios`
  para simular as respostas de cada um. Por fora da interface:
  `simulatePermission` (perder permissão grava `permission_lost`) e
  `simulateUsage` (grava `limit_reached` uma vez por dia por regra; o uso
  zera na virada do dia, pela `getDayBounds`).
  - Apps de exemplo `com.example.*`, nomes inofensivos. O lint acusou o
    `label` como texto visível; desligado só nessa lista, com o motivo no
    comentário (é nome de app, vem do sistema no aparelho).
- `getMonitoring()` (`index.ts`): instância única; nesta fase sempre o falso.
- O formato pode mudar na Fase 4, quando o módulo nativo (base: protótipo)
  for portado. Textos da notificação e da tela de interrupção ainda não estão
  na configuração: entram com o nativo.

### Testes

- `compulsion.test.ts`, `day.test.ts` (12 testes) e
  `FakeMonitoringModule.test.ts` (20 testes): permissões nas duas
  plataformas, seleção opaca, regras inválidas, `limit_reached` uma vez,
  virada da meia-noite, `unsupported` dos domínios e `getMonitoring()`.
- `bootstrap.test.ts` (abertura do banco no tratamento de erro, ver passo 7).
- Total: 16 suítes, 156 testes.

## Passo 9 · Tela "Sobre o app" (02/11/2026)

### Biblioteca

| Biblioteca | Versão | Código nativo | Por quê |
|---|---|---|---|
| `expo-application` | ~58.1.2 | sim | **Escolha do responsável (02/11/2026).** Versão e build lidos do pacote instalado |

- Alternativa descartada: `Constants.expoConfig` (`expo-constants`, já
  instalado). Ele lê o `app.config.ts` embutido no bundle. Nos builds de loja,
  o EAS incrementa o build no servidor (`appVersionSource: remote` +
  `autoIncrement`), e a tela mostraria o `versionCode` do `app.config.ts` (1),
  não o real. O campo está marcado como obsoleto e a documentação indica o
  `expo-application`.
- Usamos só `applicationName`, `nativeApplicationVersion` e
  `nativeBuildVersion`. **Não usar** `getAndroidId()` nem
  `getInstallReferrerAsync()`: são identificador do aparelho e origem da
  instalação, que o app não precisa (CLAUDE.md, seção 9).

### Tela (`app/about.tsx`)

- `src/config/appInfo.ts`: `getAppInfo()` junta nome, versão, build (do
  pacote instalado) e ambiente (da variante).
- Linhas sem toque: nome, versão, número do build e ambiente
  ("Desenvolvimento", "Prévia", "Produção"). Dado que o sistema não fornecer
  aparece como "Indisponível", nunca vazio.
- Política de privacidade: linha com "Disponível em breve", **sem ser link**
  até a Fase 7.
- Nome do ambiente por mapa com chaves literais e `satisfies
  Record<Environment, string>`: o teste de chaves recusa chave montada
  (`` t(`environments.${env}`) ``), e o `satisfies` obriga a cobrir todos os
  ambientes.

### Testes

- `__tests__/about.test.tsx` (4 testes): `getAppInfo`, os quatro dados na
  tela (V9), a política como marcador sem botão e "Indisponível" quando falta
  um dado. O `expo-application` é simulado (não há pacote instalado no Jest).
- Total: 17 suítes, 160 testes.

### No aparelho (S22): V9

- Código nativo novo: `npm run android:prebuild` + `gradlew assembleDebug`
  (13m35s) e `adb install -r` (o `adb` reiniciado antes, por causa do AP3).
- Na primeira abertura depois da reinstalação, o menu de desenvolvimento do
  Expo abre sozinho ("Continue" e "Close" o fecham). É do `expo-dev-client`,
  não do app.
- Onboarding pelos 7 "Continuar" → Perfil → Sobre o app. A tela mostrou
  `Quedo Dev`, `1.0.0`, build `1` e `Desenvolvimento`, iguais ao
  `dumpsys package br.com.quedo.app.dev` (`versionName=1.0.0`,
  `versionCode=1`). "Política de privacidade" com "Disponível em breve".
- `logcat` (`ReactNativeJS`) sem erro nem aviso.
- `npm run check:manifest`: OK nos três manifestos mesclados.

### Permissão nova trazida pelo `expo-application`

O manifesto mesclado passou a declarar
`com.google.android.finsky.permission.BIND_GET_INSTALL_REFERRER_SERVICE`. Ela
vem da biblioteca `com.android.installreferrer` (usada só por
`getInstallReferrerAsync()`, que o app não chama) e serve para ler de onde o
app foi instalado. Não estava entre as proibidas da spec 4.3.

**Decisão do responsável (02/11/2026): bloquear.**
- `app.config.ts`: incluída em `android.blockedPermissions`. O Expo gera
  `<uses-permission ... tools:node="remove" />` no manifesto do app, e o
  Gradle a tira do manifesto mesclado.
- `scripts/check-manifest.js`: incluída em `FORBIDDEN_PERMISSIONS`, para não
  voltar numa atualização de biblioteca. O script passou a ler cada
  `<uses-permission>` inteiro e a **ignorar os que têm
  `tools:node="remove"`** (são o bloqueio, não uma declaração). Dois testes
  novos: acusa a permissão e não acusa o bloqueio.
- Antes de recompilar, o script acusou a permissão nos três manifestos do
  build anterior (prova de que a verificação pega o caso real).
- Recompilado (15m04s): `check:manifest` OK nos três mesclados, que não
  listam mais a permissão. O manifesto do app (`src/main`) tem a linha com
  `tools:node="remove"`, e o script também o aprova. No S22, `dumpsys
  package` sem a permissão; a tela Sobre mostrou os mesmos dados (`Quedo
  Dev`, `1.0.0`, build `1`, `Desenvolvimento`), e os dados do app ficaram
  preservados na reinstalação (abriu no Início).

### Cuidado: encerrar o Metro inteiro

O `npx expo start` abre um processo `node` filho, que é o servidor. Encerrar
só o processo pai deixa a porta 8081 ocupada, e o próximo `expo start` falha
com "Port 8081 is being used by another process". Encerrar todos os `node`
cuja linha de comando tenha `expo` e `start`:
`Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'expo.*start' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }`.
Um aviso "Error: undefined ... URL: localhost:8081" no `logcat` logo antes de
reinstalar é do processo antigo do app perdendo o Metro (reinício do `adb`),
não do build novo.

## Passo 10 · Maestro e roteiro manual (02/11/2026)

### Instalação do Maestro (aprovada pelo responsável)

- **Maestro CLI 2.12.0** (26/10/2026). A 2.12.1 foi pulada por ter saído no
  mesmo dia.
- Origem: `maestro.zip` (349.408.958 bytes) baixado do GitHub oficial
  (`mobile-dev-inc/Maestro`, releases).
  - SHA-256 `a6044a84…63ec5e`, igual ao do GitHub e ao `checksums_sha256.txt`.
- Instalação nativa no Windows, como na documentação oficial
  (<https://docs.maestro.dev/getting-started/installing-maestro/windows>):
  - extraído em `C:\Users\User\tools\maestro`, fora do repositório;
  - usa o Java 17 (Temurin) já instalado;
  - **sem mexer no PATH**: o `scripts/run-maestro.js` acha o executável.
- **Analytics do Maestro desligado**: o script sempre define
  `MAESTRO_CLI_NO_ANALYTICS`, `MAESTRO_CLI_NO_UPDATE_CHECK` e
  `MAESTRO_CLI_ANALYSIS_NOTIFICATION_DISABLED`.
- **Funcionou no Windows com o S22 físico.** A documentação só descreve
  emuladores, mas não foi preciso nada além do `adb` já configurado. Os apps
  auxiliares do Maestro não ficaram instalados no aparelho.

### Fluxo (`.maestro/onboarding-e-abas.yaml`)

- `npm run e2e` (`scripts/run-maestro.js`, com testes) roda tudo em
  `.maestro/`.
  - Procura o Maestro em `MAESTRO_HOME`, depois em `~/tools/maestro`, depois
    no PATH.
  - No Windows, chama o `.bat` pelo `cmd.exe` direto: com `shell: true`, o
    Node avisa que os argumentos não são escapados (DEP0190).
- Antes de rodar: build de desenvolvimento instalado, Metro ligado e
  `adb reverse tcp:8081 tcp:8081`.
- **O fluxo apaga os dados do app de desenvolvimento** (`clearState`).
- O que o fluxo faz:
  - abre o app pelo link do dev client e fecha o menu do dev client se ele
    aparecer;
  - percorre as 7 telas, volta duas (pelo botão "Voltar" e pelo Voltar do
    Android) e avança de novo;
  - chega ao Início e troca as 4 abas;
  - fecha e reabre o app (abre no Início);
  - abre o "Sobre";
  - "Refazer onboarding" volta às boas-vindas.
- Tentativa malsucedida: `launchApp` antes do `openLink`. O link chegou
  enquanto o dev client abria e foi ignorado: o app ficou na tela inicial do
  dev client e o fluxo falhou esperando "Boas-vindas". Sem o `launchApp`, o
  próprio link abre o app.
- Execuções no S22, todas aprovadas:
  - fluxo curto (onboarding e abas): 3 vezes, ~1 min cada;
  - fluxo completo: 1m40s.
- A falha da primeira tentativa mostrou que o fluxo acusa quando a tela
  esperada não aparece.
- No PowerShell, a saída do Maestro mostra os acentos trocados ("In�cio").
  É só a codificação do console: as verificações acham os textos.

### Roteiro V1 a V11 (spec, seção 7)

| # | Como foi verificado | Resultado |
|---|---|---|
| V1 | `pm list packages --user 0`: `br.com.quedo.app.dev` e o protótipo `com.norte.lab.dev` ("Norte Lab") instalados juntos; nomes no lançador conferidos pelo responsável | ✅ |
| V2 | Maestro: `clearState` → abre em "Boas-vindas" | ✅ |
| V3 | Maestro: 7 telas na ordem, volta duas, avança de novo; Jest (`navigation.test.tsx`) | ✅ |
| V4 | Maestro: `stopApp` e reabertura → Início. Passo 7: `am force-stop` e reabertura, com a flag no banco. Fechamento pelo multitarefa conferido pelo responsável | ✅ |
| V5 | Maestro e Jest: Início, Estatísticas, Progresso, Perfil | ✅ |
| V6 | Maestro e Jest: Perfil → Refazer onboarding → boas-vindas | ✅ |
| V7 | Responsável no S22: escuro e claro nas 4 abas e no Sobre (passo 5: componentes) | ✅ |
| V8 | Responsável no S22: fonte no máximo nas 4 abas, no Sobre e no onboarding (passo 5: componentes) | ✅ |
| V9 | Passo 9: `Quedo Dev`, `1.0.0`, build `1`, `Desenvolvimento`, iguais ao `dumpsys package`; Maestro confere a tela | ✅ |
| V10 | Build de produção (abaixo): `check:manifest` OK | ✅ |
| V11 | Passo 7: migração 002 de teste sobre banco existente, 2 migrações aplicadas e dados preservados | ✅ |

V1, V4 (multitarefa), V7 e V8 **conferidos pelo responsável no S22 em
02/11/2026** ("Conferi, está ok"), com as instruções passo a passo. Não
alterei configurações do aparelho: tema e fonte foram trocados pelo
responsável.

### Critérios de aceite da Fase 2 (spec, seção 8)

| Critério | Evidência | |
|---|---|---|
| App instalado no S22 por build local, com os identificadores da 4.2 | Builds locais (Gradle) nos passos 2, 7 e 9; `br.com.quedo.app.dev` instalado; `expo config` dá `.dev`, `.preview` e o de produção (abaixo) | ✅ |
| Onboarding vazio e 4 abas, com a flag persistida no banco | Passo 6 (navegação) e 7 (V4 com `settings` lido do aparelho); Maestro | ✅ |
| Nenhum texto fixo: lint com a regra de texto bruto | `npm run lint` sem erro; regras do passo 4 (JSX e objetos) | ✅ |
| Migração 001 com teste; repositórios testados; `deleteAllData()` | `migrations.test.ts`, `repositories.test.ts`; V11 | ✅ |
| Borda do dia testada | `day.test.ts` (meia-noite e as duas trocas de horário de verão), com mutação de controle | ✅ |
| Interface de monitoramento com implementação falsa | `src/monitoring/` e `FakeMonitoringModule.test.ts` | ✅ |
| Tokens e componentes, tema claro e escuro | Passo 5; contraste testado; V7 | ✅ |
| Variantes; `domainMonitoring` desligada; verificação do manifesto | `expo config` nas três variantes (refeito no fim da fase); `variant.test.ts`; `check:manifest` com testes e V10 | ✅ |
| `lint`, `typecheck` e `test` locais e no CI | Local: 18 suítes, 166 testes. CI verde nos PRs #8, #9 e #10 e na `main` | ✅ |
| Fluxo Maestro no S22 | `npm run e2e`, aprovado no S22 | ✅ |
| Roteiro V1 a V11 com o responsável | Tabela acima | ✅ |
| `NOTAS-APP.md` com decisões, bibliotecas e comandos | Este arquivo | ✅ |
| Tabela de comandos do `CLAUDE.md` preenchida | Seção 10, inclusive Maestro | ✅ |

Variantes conferidas no fim da fase (`npx expo config --type public`):

| `APP_ENV` | nome | package | scheme | `extra.environment` |
|---|---|---|---|---|
| (vazio) | Quedo Dev | `br.com.quedo.app.dev` | `quedo-dev` | `development` |
| `preview` | Quedo Preview | `br.com.quedo.app.preview` | `quedo-preview` | `preview` |
| `production` | Quedo | `br.com.quedo.app` | `quedo` | `production` |

**Fase 2 pronta para revisão no chat de planejamento.** Pontos já
registrados para as próximas fases:
- Fase 3: salvar o progresso do onboarding; esconder o "Voltar" da primeira
  tela; teclado na `Screen`; "Apagar meus dados" zera o onboarding;
  `isAppRoleAllowed` ao gravar apps.
- Fase 4: voltar preditivo; borda do dia no Kotlin e no Hermes; regras de
  limite (vídeos curtos somado, apps de risco um por app).
- Fase 7: decisão sobre SQLCipher.
- Fase 10: rótulo das abas no iOS.

### V10: build de produção

- Comando: `APP_ENV=production npm run android:prebuild` e
  `gradlew assembleRelease`. Levou **23m11s**: compilação do zero, JS
  embutido e C++ para 4 arquiteturas. Não foi instalado no aparelho.
- `npm run check:manifest`: **OK** nos três manifestos mesclados do release.
- Manifesto final:
  - `package="br.com.quedo.app"` e `allowBackup="false"`;
  - permissões: `INTERNET`, `SYSTEM_ALERT_WINDOW`, `VIBRATE` e a
    `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` do próprio app.
- **As permissões de rede local do dev client** (`ACCESS_LOCAL_NETWORK`,
  `CHANGE_WIFI_MULTICAST_STATE`) e `ACCESS_NETWORK_STATE` **não vão para
  produção**. Era o ponto em aberto do passo 2.
- Depois, `npm run android:prebuild` sem `APP_ENV` voltou o `android/` para
  `br.com.quedo.app.dev`. **Cuidado:** um `prebuild` com `APP_ENV=production`
  deixa o `android/` na variante de produção até o próximo `prebuild`.

## Fase 3 · Leitura da spec 02 (02/11/2026)

Spec: `docs/specs/spec-02-onboarding-e-nucleo.md`. Documentos de partida
(PR #11): spec 02 v0.2, doc 01 v0.7 e doc 02 v0.6.

Oito pontos ambíguos levantados na leitura da v0.1. O responsável aprovou as
oito recomendações e as incorporou na **spec 02 v0.2**:

| # | Ponto | Decisão | Onde na spec |
|---|---|---|---|
| 1 | Quando a streak começa | Dia em que o usuário toca em "Começar" (não o dia em que respondeu a etapa); "há N dias" conta a partir dele. Compulsão adicionada pelo Perfil começa no dia em que é adicionada | 4.3 |
| 2 | Check-in antes do horário | Oferecido o dia todo nesta fase; o horário escolhido só vale na Fase 4, com a notificação. "Registrar recaída" substitui um "Sem recaída" do mesmo dia | 4.3 |
| 3 | O que se desfaz | Tudo o que foi **registrado hoje**, até o fim do dia, inclusive recaída marcada para ontem por engano | 4.3 |
| 4 | Recaída "ontem" antes do início | "Ontem" só é oferecido quando ontem já está no período acompanhado | 4.3 |
| 5 | Tela de bloqueio de idade | Tem "Voltar" para as boas-vindas, para corrigir um toque errado | 4.4, etapa 1 |
| 6 | "Faixas agrupadas" no resumo | Vizinhas e sobrepostas viram um intervalo só no resumo (20h–22h + 22h–24h + 23:30–01:00 = 20h–01h); o banco guarda as faixas como marcadas; faixa personalizada igual a uma fixa não duplica | 4.3 |
| 7 | Declaração por app de risco | Obrigatória para cada app marcado, sem resposta pré-marcada | 4.4, etapa 3 |
| 8 | App nas duas listas / Início sem compulsão | Mesmo app pode estar nas duas compulsões (em qual a interrupção conta fica para a Fase 4). Sem compulsão (onboarding vazio da Fase 2): estado vazio com atalho para "Adicionar compulsão" no Perfil | 4.4 e 4.5 |

Também registrados na leitura, sem mudança de escopo:
- **Seletor de horário (passo 3):** dá para fazer em JavaScript puro (hora e
  minuto de 5 em 5) ou com `@react-native-community/datetimepicker`, que tem
  código nativo. As opções serão apresentadas ao responsável antes do passo 3.
- **Permissões do `FakeMonitoringModule`:** ficam só na memória; ao reabrir o
  app voltam a "não concedidas". Esperado até a Fase 4 (spec 02 v0.2, 4.7).
- **R10:** o app de desenvolvimento no S22 terminou o último fluxo Maestro com
  o onboarding desfeito ("Refazer onboarding"). Antes do passo 2, concluir o
  onboarding no build da Fase 2 para testar a migração 002 sobre um banco com
  a flag gravada.

## Fase 3 · Passo 1 · Domínio (02/11/2026)

Nenhuma biblioteca nova. Tudo em `src/domain/`, sem React nem banco.

| Arquivo | Conteúdo |
|---|---|
| `day.ts` | Novos: `fromDayKey` (AAAA-MM-DD → início do dia local; null para chave inválida ou data inexistente) e `addCalendarDays` (dias de calendário, nunca "N × 24 h") |
| `streak.ts` | `MILESTONE_DAYS` (lista provisória, único lugar), `getStreakBase` e `getStreakDays` (mesma regra nas duas mecânicas), `getNextMilestone`, `getAbstinenceStart` (do dia do "Começar" menos N) e `isValidDaysAlreadyWithoutRelapse` (1 a 3650) |
| `checkIn.ts` | Enums `CHECK_IN_ANSWERS` e `CHECK_IN_SOURCES`, `DEFAULT_CHECK_IN_MINUTES` (1260), `isValidCheckInMinutes`, `getTodayCheckInStatus`, `getRelapseDayOptions` ("ontem" só com início antes de hoje), `getRelapseDayKey` e `canUndo` (pelo dia do registro, não pelo dia a que se refere) |
| `timeRange.ts` | `TimeRange` em minutos, `parseTimeRange`/`formatTimeRange` (`HH:MM-HH:MM`), `PRESET_TIME_RANGES` (as 12 de 2 horas), `isWithinTimeRange` (início incluso, fim excluso, atravessando a meia-noite), `addTimeRange` (sem duplicata) e `mergeTimeRanges` para o resumo (vizinhas e sobrepostas unidas, inclusive através da meia-noite; `ALL_DAY` quando cobrem as 24 horas) |
| `triggers.ts` | `EMOTIONS`, `WEEKDAYS` (domingo = 0, como `Date.getDay()`), atalhos "Dias úteis"/"Fim de semana" com `toggleWeekdayShortcut` e `isValidTriggerValue` por `kind` |
| `onboarding.ts` | `ONBOARDING_STEPS` (os nomes das rotas, futuro `settings.onboarding_step`), etapa seguinte e anterior, limite diário (opções, padrão 60, 5 a 600) e motivação (3 a 280 caracteres sem os espaços das pontas; emoji conta 1) |
| `suggestedApps.ts` | Pacotes pré-marcados por papel (TikTok com os dois pacotes) e `getPreselectedPackages` |

Regras escolhidas na implementação, dentro da spec:
- **Base da streak igual nas duas mecânicas (correção do responsável na
  revisão do PR #12, 02/11/2026):** o mais recente entre o início e o
  **próprio dia do último evento** (recaída na abstinência, dia reprovado na
  moderação). No dia da quebra a streak é 0 e no dia seguinte é 1, nas duas
  compulsões. A primeira versão do PR usava o dia seguinte ao reprovado na
  moderação, como a spec 02 v0.2 (4.3) descreve; a regra nova vem na spec
  02 v0.3, do chat de planejamento.
- A streak nunca é negativa: início no futuro dá 0.
- Eventos com chave inválida ou em dia futuro são ignorados no cálculo.
- Toque num atalho de dias: com todos os dias dele marcados, desmarca esses
  dias; senão, marca os que faltam. Os outros dias não mudam.
- O `isAppRoleAllowed` ao gravar apps fica para o passo 2 (repositórios).
- A lista do `FakeMonitoringModule` com os pacotes sugeridos fica para o
  onboarding (passo 4), onde a pré-marcação é usada.

### Testes

123 testes no domínio (273 no total), com virada de dia, mês e ano e o horário
de verão de São Paulo (dia de 23 horas sem meia-noite, dia de 25 horas).

Mutação de controle, cada uma derrubando ao menos um teste (refeita depois da correção da base):

| # | Mutação | Falhas |
|---|---|---|
| M1 | Base no dia seguinte ao evento (regra antiga da moderação) | 10 |
| M1b | Evento ignorado (base sempre no início) | 11 |
| M1c | Evento antes do início conta | 2 |
| M2 | "Há N dias" como N × 24 h | 1 (depois do teste novo) |
| M3 | Faixas vizinhas não se juntam | 4 |
| M4 | Faixa que atravessa a meia-noite com `&&` | 3 |
| M5 | Sem junção através da meia-noite | 5 |
| M6 | "Ontem" oferecido no dia do início | 1 |
| M7 | Desfazer por 24 horas em vez de "registrado hoje" | 1 |
| M8 | Eventos futuros contam | 2 |

**M2 sobreviveu na primeira rodada:** o teste de 120 dias atravessava as duas
trocas do horário de verão, e a hora a menos e a hora a mais se anulavam.
Entrou um caso que atravessa só o início (10 dias antes de 10/11/2018).

## Fase 3 · Passo 2 · Banco (02/11/2026)

Nenhuma biblioteca nova. A spec 02 v0.3 (base da streak igual nas duas
mecânicas) entrou no primeiro commit da branch `fase3/banco`.

### Migração 002

A "migração 002" da spec é o arquivo `drizzle/0001_fase3_core.sql` (o
drizzle-kit numera a partir de 0000).

| Tabela | Mudança |
|---|---|
| `settings` | `onboarding_step` (nula ou uma das 7 etapas) e `check_in_minutes` (padrão 1260, de 0 a 1439), com CHECK |
| `triggers` | CHECK do `value` conforme o `kind` (faixa `HH:MM-HH:MM` com horas até 23 e início diferente do fim; dia `0` a `6`; emoção da lista) |
| `check_ins` | nova; única por (`compulsion_id`, `day_key`); CHECK de `answer`, `source` e formato do dia |
| `relapses` | nova; única por (`compulsion_id`, `day_key`) |
| `day_states` | nova; chave primária (`compulsion_id`, `day_key`); contagens não negativas; `failed_reason` preenchido só em dia reprovado |

As três tabelas novas apagam em cascata com a compulsão.

### Cuidados com o drizzle-kit (importante para as próximas migrações)

1. **Ao recriar uma tabela, o `INSERT ... SELECT` gerado copiava as colunas
   novas da tabela antiga, onde elas ainda não existem.** Para adicionar um
   CHECK, o SQLite exige recriar a tabela (`__new_settings`, cópia, `DROP`,
   `RENAME`). No SQLite, um nome entre aspas duplas que não existe vira texto
   literal: a cópia gravaria o texto `'onboarding_step'` e o CHECK recusaria.
   - Corrigido à mão no SQL (só as 5 colunas antigas).
   - Coberto pelo teste R10 em Jest: falha com o SQL original (mutação D1).
   - **Sempre ler o SQL gerado** quando ele tiver `__new_`.
2. **CHECK com o nome da tabela quebra a recriação.** O Drizzle escreve
   `"settings"."id"`, que não existe dentro de `__new_settings`. Os CHECKs
   novos, e os de `settings` e `triggers` (recriadas), citam só a coluna
   (helper `column()` no esquema). Os CHECKs da 001 nas tabelas que não mudam
   ficaram como estavam: mudar o texto deles faria o drizzle-kit recriar a
   tabela, e recriar `user_compulsions` apagaria em cascata os filhos (o
   `PRAGMA foreign_keys=OFF` não vale dentro da transação da migração). Ver
   a regra de tabela-pai no passo 3.
3. **`NULL in (...)` dá NULL, e o SQLite aceita CHECK com resultado NULL.**
   O CHECK de `failed_reason` precisou de `is not null` explícito; o teste de
   restrições pegou o erro.
4. A migração roda numa transação: se falhar, nada fica pela metade (teste
   com um gatilho que a 002 passa a recusar). Na Fase 2 nenhuma tela gravava
   gatilhos, então esse caso não existe fora de testes.

### Repositórios (`src/data/repositories.ts`)

- `settings`: `setOnboardingStep` e `setCheckInMinutes` (valida 0 a 1439).
- `compulsions`:
  - `setStartedAt`, para o dia do "Começar";
  - `setDailyLimit`, só na moderação e de 5 a 600; `add` também recusa limite
    na abstinência.
- `monitoredApps`: confere o papel com `isAppRoleAllowed` em toda gravação
  (pendência herdada) e `replaceForCompulsion` troca a lista numa transação.
- `triggers`: valida o `value` pelo domínio antes do banco; `replaceAll` numa
  transação.
- `checkIns.answer`:
  - substitui a resposta do dia;
  - "recaída" grava também a recaída do dia, e "sem recaída" apaga a recaída
    do dia;
  - tudo numa transação.
- `relapses.record` grava a recaída e o check-in do dia como "recaída", numa
  transação.
- `checkIns.undo` e `relapses.undo` apagam os dois registros do dia. Quem
  decide se ainda pode desfazer é a interface, com `canUndo`.
- Check-in e recaída só na abstinência; estado do dia só na moderação
  (`dayStates.markFailed` e `listFailedDayKeys`, para a Fase 4 e a streak).
- `deleteAllData` cobre as três tabelas novas e zera as colunas novas de
  `settings`.

### Testes

318 no total (69 em `src/data/`):
- R10 em Jest: um banco só com a 001 e dados como a Fase 2 gravaria; a 002
  aplica e preserva tudo, e a cascata continua valendo depois de recriar
  `triggers`;
- rollback da migração;
- restrições novas, nos dois sentidos (recusa e aceita);
- transação da recaída e do check-in (com um gatilho SQL que faz a recaída
  falhar).

Mutação de controle:

| # | Mutação | Falhas |
|---|---|---|
| D1 | SQL da 002 como o drizzle-kit gerou | 1 (R10) |
| D2 | Sem `isAppRoleAllowed` | 2 |
| D3 | Recaída sem transação | 1 |
| D4 | "Sem recaída" não apaga a recaída do dia | 1 |
| D5 | Check-in "recaída" não grava a recaída | 3 |
| D6 | Desfazer deixa a recaída | 1 |

### No aparelho (S22): R10

1. Código da `main` (esquema da Fase 2) no Metro. Um fluxo Maestro
   temporário (fora do repositório) apagou os dados e concluiu o onboarding
   vazio. No banco: 1 migração aplicada e `settings` = `[1, 1, 6]`.
2. Metro com a `fase3/banco`, app fechado (`am force-stop`) e reaberto pelo
   link do dev client.
3. **O app abriu no Início, sem tela de erro e sem erro de JavaScript no
   `logcat`.** No banco:
   - **2 migrações aplicadas** e as tabelas `check_ins`, `day_states` e
     `relapses`;
   - em `settings`, as colunas novas e `onboarding_completed = 1` preservado:
     `[1, 1, null, 1260, 6]` (id, concluído, etapa, check-in, limite de
     notificações).
4. A 002 é a migração real, não de teste: o banco do aparelho continua válido
   e não precisou de `pm clear`.

Cuidados descobertos:
- Com o cache do Metro limpo (`--clear`), o menu do dev client aparece depois
  das batidas opcionais do fluxo Maestro ("Continue"/"Close") e cobre o app.
  No fluxo temporário, o Voltar do Android fechou o menu. Rever no passo 7.
- **`Start-Process adb start-server -Wait` trava**: o `-Wait` espera também o
  daemon do adb, que fica rodando. Matar o `adb.exe` e chamar
  `adb devices` direto (sobe o daemon sozinho).
- No Git Bash, caminhos do aparelho como `/sdcard/...` precisam de
  `MSYS_NO_PATHCONV=1`; senão viram `C:/Program Files/Git/sdcard/...`.

## Fase 3 · Passo 3 · Componentes (02/11/2026)

### Regra: migração que recria tabela-pai (pedido do responsável na revisão do PR #13)

**Toda migração que recriar uma tabela com filhos (hoje `user_compulsions`)
precisa ser revisada à mão e passar no teste de preservação das tabelas
filhas.**

Por quê:
- As migrações rodam numa transação, onde o `PRAGMA foreign_keys=OFF` que o
  drizzle-kit escreve não tem efeito.
- O `DROP TABLE` da tabela-pai faz um `DELETE` implícito, e a cascata apaga
  apps, gatilhos, check-ins, recaídas e estados do dia.
- Não dá erro: os dados somem em silêncio.

O teste (`src/data/migrations.test.ts`, "migrações não apagam linhas de
tabelas filhas"):
- **Cada migração depois da primeira** é aplicada sobre um banco com todas as
  tabelas filhas e os pais delas populados (`FIXTURE_ROWS`). Depois da
  migração, a contagem de linhas de cada uma tem de ser igual à de antes.
- **As tabelas vêm do próprio banco**, pelas chaves estrangeiras
  (`PRAGMA foreign_key_list`). Se uma migração criar uma tabela filha nova sem
  linhas em `FIXTURE_ROWS`, o teste falha com "Tabela sem linhas de teste".
  Conferido tirando as linhas de `relapses`.
- **Controle:** uma migração de teste recria `user_compulsions` com
  `PRAGMA foreign_keys=OFF`, como o drizzle-kit faria. Os filhos (apps,
  check-ins) chegam a 0. Isso confirma o risco no próprio migrador.

Se um dia for preciso recriar uma tabela-pai, o caminho é escrever a
migração à mão, sem `DROP TABLE` da tabela-pai. Exemplos: só `ALTER TABLE ...
ADD COLUMN`, ou copiar e recriar também os filhos na mesma migração. Discutir
antes com o responsável.

### Componentes (`src/ui/`)

Nenhuma biblioteca nova. Todos recebem os textos já traduzidos, como os da
Fase 2.

| Componente | O que faz |
|---|---|
| `Chip` | Seleção com área de toque de 48 dp. Papel `checkbox` (múltipla) ou `radio` (simples), com `checked` anunciado. Marcado e desmarcado diferem no fundo e no peso da fonte, não só na cor |
| `ChipGroup` | Chips em linhas que quebram. Múltipla: cada toque alterna e a seleção sai na ordem das opções. Simples: tocar marca só um, e tocar de novo não desmarca |
| `TextField` | Rótulo (nome acessível), apoio, contador e erro. O erro substitui o apoio e põe o contorno na cor de erro; com foco, o contorno fica na cor de ação e mais grosso. O leitor de tela ouve o erro ou o apoio e o contador. A contagem e a validação ficam com quem usa (ex.: `getMotivationLength`) |
| `confirmDialog` | Diálogo de confirmação do sistema (`Alert`), como permite a spec 4.7. Resolve `true` só ao confirmar; cancelar ou tocar fora dá `false`. Para duas etapas ("Apagar meus dados"), chamar duas vezes |

Notas:
- **Contraste:** os componentes novos só usam pares de cores que o teste de
  contraste já cobre (texto e contorno sobre `surface`, `onPrimary` sobre
  `primary`, `danger` sobre `surface`).
- **Grupo de rádio:** o `ChipGroup` simples leva `accessibilityRole="radiogroup"`
  mas não é um elemento acessível próprio. Se fosse, o TalkBack o leria como
  um bloco só e não chegaria aos chips. Por isso o teste confere o papel pelas
  propriedades, não por `getByRole`.
- **RNTL 14:** `fireEvent` é assíncrono e precisa de `await`; sem ele, o
  estado (ex.: foco) não é aplicado antes da conferência.
- **Teclado na `Screen`:** fica para o passo 4, com o campo de motivação no
  aparelho (R12). O Android 16 força edge-to-edge, e o comportamento do
  teclado precisa ser medido no S22.
- **Etapas do onboarding em dois lugares:** `src/features/onboarding/steps.ts`
  (Fase 2) e `ONBOARDING_STEPS` no domínio (passo 1). Unificar no passo 4.

### Seletor de horário: opções levantadas (02/11/2026)

Documentação consultada: página do `@react-native-community/datetimepicker`
no Expo (versão recomendada 9.2.1), o README da biblioteca e as páginas do
`@expo/ui` (versão recomendada ~58.0.26, `DateTimePicker`/`TimePickerDialog`
em Jetpack Compose). A página do Expo recomenda o `@expo/ui` como substituto
do `datetimepicker`.

| Opção | Código nativo | Prós | Contras |
|---|---|---|---|
| A. Componente próprio em JS (hora e minuto com − e +, minuto de 5 em 5) | Não | Sem recompilar; tema claro/escuro, fonte grande e TalkBack sob nosso controle; testável no Jest; igual no iOS depois | Não é o relógio do sistema; mais código nosso |
| B. `@react-native-community/datetimepicker` 9.2.1 | Sim | Relógio nativo do Android, familiar; 24 h | Recompilar e confirmar; no Android, o tema escuro depende do tema do app; `minuteInterval` sem suporte documentado no Android; manutenção incerta (procura mantenedores, mudança de nome prevista) |
| C. `@expo/ui` ~58.0.26 (Compose, Material 3) | Sim | Mantido pelo Expo, acompanha o SDK; Material 3; iOS em SwiftUI depois | Recompilar e confirmar; exige o `Host` em volta; pacote novo (pronto para produção desde o SDK 56) e APIs ainda mudando; sem orientação de acessibilidade na documentação |

**Decisão do responsável (02/11/2026): opção A**, com três requisitos:
1. no TalkBack, hora e minuto são controles ajustáveis (deslizar para cima e
   para baixo muda o valor) e o leitor anuncia o horário completo, por
   exemplo "21 horas e 30 minutos";
2. os valores dão a volta (23 → 00, 55 → 00), e segurar o botão repete o
   ajuste;
3. cada botão tem 48 dp de área de toque, testado com a fonte no máximo.

### `TimePicker` e `TimeRangePicker`

- **Valor:** minutos desde a meia-noite (0 a 1439), como `check_in_minutes`.
  Minuto de 5 em 5 por padrão (`minuteStep`).
- **Ajuste (funções puras, testadas):**
  - `stepHours` dá a volta no dia;
  - `stepMinutes` dá a volta na hora sem mudar a hora;
  - um minuto fora do passo (ex.: 07) vai ao múltiplo seguinte ou anterior.
- **TalkBack:**
  - cada unidade (hora, minuto) é uma `View` acessível com papel
    `adjustable`, ações `increment`/`decrement` e `accessibilityValue` com o
    horário completo falado;
  - o rótulo é "Nome do campo, Hora" ou "Nome do campo, Minutos";
  - os botões + e − ficam dentro da unidade e não recebem foco separado; o
    ":" fica escondido do leitor;
  - o horário falado vem do i18n (`common:timePicker`): "zero hora",
    "1 hora e 5 minutos", "21 horas" (sem "e zero minuto").
- **Segurar:**
  - um toque ajusta uma vez (`onPress`);
  - segurar por 400 ms ajusta e repete a cada 120 ms (`onLongPress` e
    `setInterval`), até soltar (`onPressOut`) ou a tela sair;
  - depois de um toque longo, o Pressable não chama `onPress`, então não há
    ajuste extra ao soltar;
  - a repetição parte sempre do valor mais recente (ref atualizada num
    efeito; o React Compiler não aceita atualizar ref durante a
    renderização).
  - O ajuste começa no `onPress`, e não no `onPressIn`, para que encostar
    no botão ao rolar a tela não mude o valor.
- **`TimeRangePicker`:** início e fim. Avisa "Termina no dia seguinte" quando o
  fim é menor que o início e mostra erro quando os dois são iguais.

Testes (22) e mutação de controle, com as 8 mutações derrubando testes:

| # | Mutação | Falhas |
|---|---|---|
| T1 | Hora sem volta | 3 |
| T2 | Minuto sem volta | 4 |
| T3 | Soltar não para a repetição | 2 |
| T4 | Segurar não repete | 2 |
| T5 | Sem papel `adjustable` | 9 |
| T6 | Deslizar para cima não aumenta | 1 |
| T7 | Sem o horário falado | 8 |
| T8 | Botão com altura fixa de 40 | 2 |

### Tela "Componentes" (só em development)

`app/dev-components.tsx`, no Perfil, ao lado de "Refazer onboarding":
- é a vitrine dos componentes do passo 3, para conferir tema, fonte e
  TalkBack no aparelho antes de eles entrarem nas telas;
- em preview e produção, redireciona para o início (testado);
- os textos ficam no namespace `dev` do i18n.

### No aparelho (S22, fonte no máximo)

- `font_scale` = 2.0 (máximo, como deixado pelo responsável na Fase 2) e
  densidade 480 (3 px por dp). Medido pelo `uiautomator`.
- **Os quatro botões + e −: 48,0 × 48,0 dp**, com o símbolo inteiro. Os
  números (21 : 00) aparecem ampliados e sem corte.
- **Chips:** 53 dp de altura; o de texto longo quebra em duas linhas e
  cresce para 89 dp.
- A captura de tela usada na conferência foi apagada (mostrava a barra de
  status).
- **TalkBack conferido pelo responsável no S22** (02/11/2026, depois do PR
  #14): hora e minuto respondem a deslizar para cima e para baixo e anunciam
  o horário. Observação dele: leva um tempo para entender como o controle
  ajustável funciona. Considerar uma dica curta (`accessibilityHint`) quando
  o seletor entrar nas telas.

## Fase 3 · Passo 4 · Onboarding (02/11/2026)

### Parte 1: progresso salvo, retomada e Voltar

- **Etapas num lugar só:** `src/features/onboarding/steps.ts` agora
  reexporta as do domínio (`ONBOARDING_STEPS`, seguinte e anterior), que
  também alimentam o CHECK de `settings.onboarding_step`.
- **`onboardingProgress`** (mesmo padrão do `onboardingStatus`):
  - começa em memória e o `initializeDatabase` o liga a
    `settings.onboarding_step`;
  - `setStep` grava antes de mudar; se o banco falhar, quem chamou não navega.
- **Ao avançar:** cada "Continuar" grava a etapa seguinte. A última limpa a
  etapa (null) antes de marcar o onboarding como concluído.
- **Retomada (R3):**
  - as boas-vindas, onde o app abre, redirecionam (`<Redirect>`) para a
    etapa gravada;
  - a retomada vale uma vez por abertura do app: qualquer etapa que aparece
    marca a retomada como feita, e voltar às boas-vindas depois não pula de
    novo;
  - o `connect` (na abertura) a reativa.
- **Voltar:**
  - o botão do app e o do Android vão sempre à etapa anterior;
  - se ela está logo abaixo na pilha, `router.back()`; senão (depois de uma
    retomada a pilha não tem as anteriores), `router.replace` para ela;
  - **a primeira tela não tem botão Voltar**, e o Voltar do Android nela pede
    confirmação (pendência herdada).
- **Tentativas que não funcionaram:**
  - **`navigation.reset`** com a pilha das etapas: foi chamado com o estado
    certo, mas a pilha do onboarding (dentro do `Stack.Protected`) continuou
    só com as boas-vindas, mesmo com atraso;
  - **`router.push` em sequência num efeito:** empilhava, mas falha com "the
    imperative router is unavailable before the first render has finished"
    quando a tela monta antes do roteador, e deixava as boas-vindas em
    branco ao voltar;
  - a solução declarativa (redirecionar e Voltar explícito) não depende do
    momento do roteador.
- **Lista do `FakeMonitoringModule`:** ganhou os seis sugeridos com nomes
  reais (Instagram, TikTok, YouTube, Kwai, X, Reddit), além dos de exemplo.
- **Testes:**
  - navegação: grava ao avançar, limpa ao concluir, retoma na etapa, Voltar
    do app e do Android depois de retomar, primeira tela sem Voltar;
  - unitários do `onboardingProgress`;
  - o Voltar do Android é simulado capturando os listeners do
    `BackHandler`, porque o mock do React Native 0.88 não tem
    `mockPressBack`.
  - **372 testes no total.**
- **No S22 (R3):**
  1. "Refazer onboarding" e três "Continuar" levaram a "Gatilhos"; no banco,
     `settings` = `[1, 0, "triggers", 1260, 6]`.
  2. `am force-stop` e reabertura levaram **direto a "Gatilhos"**.
  3. O Voltar do app levou a "Configuração", e o do Android a "O que você
     quer mudar".
  4. As boas-vindas já não têm botão Voltar.

**Decisão do responsável (02/11/2026):** o passo 4 vai em três PRs: (1)
progresso e Voltar; (2) etapas 1 a 3; (3) etapas 4 a 7. Nos PRs das etapas,
os textos novos ficam listados no próprio PR, agrupados por tela, para
revisão. O seletor de horário ganha a dica do leitor de tela "Deslize para
cima ou para baixo para mudar".

### Parte 2: etapas 1 a 3

- **Etapa 1, boas-vindas:**
  - apresentação, a frase de privacidade e a pergunta "Você tem 18 anos ou
    mais?";
  - "Sim" grava `age_confirmed_at` e avança;
  - "Não" abre `app/(onboarding)/underage.tsx` sem gravar nada (nem etapa),
    com "Voltar e corrigir a resposta". Reabrir o app volta às boas-vindas
    (R1).
- **Etapa 2, compulsões:**
  - dois `OptionCard` (componente novo: caixa de seleção com título e uma
    linha de explicação);
  - a ordem de escolha vira a ordem de inserção no banco (e dos cards no
    Início);
  - tirar uma compulsão já gravada pede confirmação, e ao avançar ela é
    apagada com as respostas (cascata);
  - o gravado é lido na hora de usar, porque a tela continua montada quando
    se volta a ela.
- **Etapa 3, configuração:** uma seção por compulsão, na ordem da escolha.
  - **Vídeos curtos:**
    - apps (chips) e limite (30/45/60/90/120 ou "Outro", com campo
      numérico);
    - na primeira vez, os sugeridos instalados vêm pré-marcados;
    - ao voltar, aparece o gravado (critério: `daily_limit_minutes` não
      nulo).
  - **Conteúdo adulto:**
    - "Estou começando hoje" ou "há N dias", com campo numérico;
    - apps de risco opcionais, com os sugeridos pré-marcados;
    - para cada app marcado, "Você costuma ver esse tipo de conteúdo no
      {app}?" com Sim/Não, obrigatório e sem resposta pré-marcada;
    - horário do check-in (`TimePicker`, padrão 21h).
  - Enquanto a lista de apps carrega, o "Continuar" fica desabilitado
    ("Carregando os apps do aparelho…"); sem isso, gravaria uma lista vazia.
- **`OnboardingStepScreen`:**
  - recebe conteúdo, `blockedReason` (desabilita o "Continuar" e mostra o
    motivo, com `accessibilityLiveRegion`) e `onContinue` (grava antes de
    avançar);
  - `renderActions` troca o "Continuar" (Sim/Não da idade).
- **Validação no domínio:** `getCompulsionChoiceProblem`,
  `getShortVideoSetupProblem`, `getAbstinenceSetupProblem` e
  `parseWholeNumber`.
- **Textos revisados pelo responsável no PR #16 (03/11/2026):** código e
  migração 003 aprovados. Ajustes aplicados:
  - "Responda à pergunta…" (com crase);
  - "…esse tipo de conteúdo em {app}?" (em vez de "no");
  - botão "Não, tenho menos de 18";
  - apps de risco: "O Quedo avisa depois de 10 minutos de uso em cada um."

### Migração 003: `user_compulsions.initial_streak_days`

- **Por quê:** a spec v0.2 manda contar o início a partir do dia do
  "Começar". O "há N dias" é respondido na etapa 3, então o N precisa ficar
  guardado até a etapa 7, e nenhuma coluna existente servia.
- **Como:** coluna nova, nula, só com `ALTER TABLE ... ADD`, sem CHECK. Um
  CHECK obrigaria a recriar `user_compulsions`, a tabela-pai da regra acima.
  A validação (0 ou de 1 a 3650, só na abstinência) fica no repositório
  (`setInitialStreakDays`).
- **Testes:** o teste das tabelas filhas passou a cobrir a 003 sozinho, e os
  testes de migração não contam mais um número fixo de migrações.

### Testes e aparelho

- **394 testes no total:**
  - `__tests__/onboardingSteps.test.tsx` (11): idade, bloqueio, ordem da
    escolha, confirmação ao tirar, pré-marcação, declaração obrigatória,
    validação do limite e dos dias, gravação e volta mostrando o gravado;
  - navegação atualizada: o teste usa um banco sql.js por teste, por um
    `getRepositories` simulado.
- **No S22**, com `pm clear` do app de desenvolvimento, tema escuro e fonte
  no máximo:
  - "Não" mostrou o bloqueio, e "Voltar e corrigir a resposta" voltou;
  - "Sim" levou às compulsões; escolher as duas e "Continuar" levou à
    configuração, com as seções na ordem da escolha, os seis sugeridos na
    lista, 60 min marcado e X e Reddit pré-marcados como risco;
  - nada cortado;
  - no banco: 3 migrações aplicadas, 2 compulsões e etapa `setup`.

### Parte 3: etapas 4 a 7 e teclado

- **Etapa 4, gatilhos:**
  - as 12 faixas de 2 horas em chips ("00h–02h" … "22h–24h");
  - "Adicionar faixa personalizada" abre o `TimeRangePicker` (padrão
    23h–01h) com "Adicionar faixa". Início igual ao fim fica bloqueado com o
    motivo, e uma faixa igual a uma das fixas marca a fixa, sem duplicar;
  - as faixas personalizadas aparecem marcadas, e tocar numa tira;
  - dias com os atalhos "Dias úteis" e "Fim de semana" (`toggleWeekdayShortcut`)
    e os 6 sentimentos;
  - tudo opcional. Os gatilhos são gerais (`compulsion_id` nulo), gravados com
    `triggers.replaceAll`.
- **Etapa 5, motivação:**
  - campo de várias linhas com exemplos neutros e contador "N/280" (contagem
    do domínio, emoji conta 1);
  - o mínimo de 3 aparece como motivo do botão; acima de 280, erro no campo;
  - grava sem os espaços das pontas.
- **Etapa 6, permissões** (ordem do doc 01, seção 4.3: notificações, acesso
  a dados de uso, sobreposição):
  - cada cartão explica "Para que serve" e "O que o Quedo não faz" antes do
    "Permitir" (divulgação destacada); "Agora não" ou pedido negado mostram
    que dá para permitir depois, no Perfil;
  - "Bom saber": a notificação permanente e a demora depois de reiniciar o
    celular;
  - nada obrigatório. Os pedidos vão ao `FakeMonitoringModule`. A spec 4.4
    lista "acesso ao uso, sobreposição, notificações", sem dizer que é a
    ordem; segui a ordem lógica do doc 01.
- **Etapa 7, seu plano:**
  - resumo por compulsão (apps, limite, início, apps de risco, horário do
    check-in), gatilhos com as faixas unidas (`mergeTimeRanges`: 20h–22h,
    22h–24h e 23h30–01h viram "20h–01h", R5), dias, sentimentos e a
    motivação;
  - "Começar" grava o início: na abstinência, o dia do "Começar" menos os
    dias informados (`getAbstinenceStart`); na moderação, o próprio
    instante. Depois limpa a etapa e conclui o onboarding;
  - sem teste nem preço (Fase 6).
- **Rótulos:** `useTriggerLabels` monta horários ("22h", "23h30", meia-noite
  no fim como "24h"), dias e emoções a partir do i18n (`common:time`,
  `weekdays`, `emotions`), com chaves literais e `satisfies`.

### Teclado na `Screen` (pendência herdada)

- **Primeira tentativa:** `KeyboardAvoidingView` com `padding` só no iOS e
  nada no Android, como o guia de teclado do Expo sugere. **Não funcionou no
  S22:** o app tem `adjustResize`, mas com edge-to-edge
  (`edgeToEdgeEnabled=true`, obrigatório no Android 15+) a janela não
  encolhe. O conteúdo ficou parado e o contador da motivação ficou meio
  coberto pelo teclado, que começa em y = 1314 px.
- **Solução:** `behavior="padding"` também no Android, e
  `keyboardShouldPersistTaps="handled"` no `ScrollView`.
  - Na motivação, a área de rolagem passou a terminar exatamente no topo do
    teclado (1314 px), e o resto fica alcançável rolando.
  - Na configuração, o campo "Há quantos dias?" estava em 2148 px. Ao tocar
    nele, foi levado a 1170 px e terminou em 1314 px, logo acima do teclado.
- **Sem teste automático:** o RNTL 14 não tem mais as consultas `UNSAFE_*`, e
  a prop `behavior` não chega aos elementos nativos. A evidência é a medição
  acima.
- **Sem biblioteca nativa:** a `react-native-keyboard-controller` não foi
  necessária.

### Testes e aparelho

- **407 testes no total.** `__tests__/onboardingSteps.test.tsx` cobre as 7
  etapas (24 testes), com um banco sql.js e um `FakeMonitoringModule` novos a
  cada teste (`getMonitoring` simulado).
- **No S22** (tema escuro e fonte no máximo), um fluxo Maestro temporário
  (fora do repositório) foi da configuração até a motivação:
  - respondeu Sim para X e Reddit;
  - marcou 20h–22h, 22h–24h e "Fim de semana";
  - digitou a motivação, com o teclado medido como acima.
- **O fluxo Maestro do repositório (`.maestro/onboarding-e-abas.yaml`) está
  desatualizado:** ele toca "Continuar" nas boas-vindas. É reescrito no passo
  7, com os quatro fluxos da spec.

### Revisão do responsável no PR #17 (04/11/2026)

- **Acesso a dados de uso:** o "Para que serve" ganhou "Também vê a lista de
  apps instalados, só para você escolher quais acompanhar." O relatório da
  Fase 1 exige essa justificativa para a lista de apps. O teste da etapa 6
  confere a frase no cartão.
- **Plural no resumo:** "Sem recair há {{days}} dias" não tinha plural, e com
  N = 1 saía "há 1 dias". Passou a `startDaysAgo_one`/`_other` com `count`.
  - Sem `_zero`: o texto só aparece com 1 a 3650 dias (com zero, o resumo
    mostra "Começando hoje"). É a primeira entrada de `PLURALS_WITHOUT_ZERO`
    no `keys.test.ts`.
  - Teste novo: "Sem recair há 1 dia". Antes da correção, ele falhou.
- **408 testes no total.**

### Para o passo 6 (Perfil)

- **Item "Permissões" no Perfil**, reaproveitando a etapa 6 do onboarding
  (`PermissionsStep`). O texto "Dá para permitir depois, no Perfil", mostrado
  ao recusar, promete isso (doc 01, seção 6.9). Pedido do responsável na
  revisão do PR #17.

## Fase 3 · Passo 5 · Tela Início (04/11/2026)

Nenhuma biblioteca nova. Branch `fase3/inicio`.

### Domínio (`src/domain/overview.ts`)

- `getAbstinenceOverview` junta streak, próximo marco e check-in num resumo do
  dia, para a interface só desenhar:
  - check-in de hoje (pendente ou respondido, com `canUndo`);
  - `yesterdayRelapseUndoable`: recaída de ontem registrada hoje;
  - `relapseDays`: os dias que "Registrar recaída" oferece, **sem os que já
    têm recaída**. Com recaída hoje e ontem, o botão some;
  - `relapseRecordedToday`: mostra a mensagem de apoio (P8) no dia em que a
    recaída foi registrada, para hoje ou para ontem.
- `getModerationOverview`: streak e próximo marco a partir dos dias
  reprovados.
- `sumUsageMinutes`: uso de hoje somado só entre os apps escolhidos,
  arredondado para baixo.

### Tela (`src/features/home/`, `app/(tabs)/index.tsx`)

- Um card por compulsão **ativa** (pausada não aparece), na ordem da escolha.
- **Recarrega** ao ganhar o foco (volta das permissões e, no passo 6, do
  Perfil), ao voltar do segundo plano (`AppState`) e à meia-noite (um
  `setTimeout` até `startOfNextDay`).
- As gravações usam o dia do momento do toque, não o do último carregamento.
- **Card de conteúdo adulto:** streak ("0 dias", com `_zero`), "sem recair",
  próximo marco, "Como foi hoje?" com "Sem recaída" e "Tive uma recaída",
  resposta com "Desfazer" e "Registrar recaída".
- **Registrar recaída:** diálogo do sistema em que confirmar já é escolher o
  dia. Com os dois dias: "Cancelar", "Ontem" e "Hoje". Com um só: "Cancelar"
  e "Registrar", com a mensagem do dia. `choiceDialog` novo em `src/ui/`, ao
  lado do `confirmDialog` (o Android mostra no máximo três botões, então são
  até duas escolhas).
- **Card de vídeos curtos:** "42 min de 60 hoje", lido de `getUsageToday()`.
  Sem permissão ou sem suporte: "O acompanhamento do tempo ainda não está
  ativo." com "Ver permissões". Outro erro do monitoramento não é escondido.
- **Sem compulsão:** estado vazio com "Escolher no Perfil", que abre a aba
  Perfil. O "Adicionar compulsão" entra no passo 6.
- **Botão de emergência (Fase 4):** o espaço previsto é acima dos cards,
  marcado no código.
- Tocar no card não faz nada nesta fase.
- Os rótulos das compulsões ganharam `common:compulsions` (spec 4.1), para o
  Início e o Perfil. O onboarding segue com as suas chaves.
- O doc 01 (6.1) cita "Dia 12" para a abstinência; segui a spec 4.5 ("12
  dias").

### Permissões fora do onboarding (`app/permission-status.tsx`)

- Os cartões da etapa 6 viraram `src/features/permissions/PermissionCards.tsx`,
  usados pela etapa e pela tela nova.
- A rota não pode se chamar `/permissions`: a etapa do onboarding já ocupa
  esse caminho (grupos não entram no caminho).
- Na tela nova, recusar mostra "Dá para permitir quando quiser, nesta tela."
  em vez de "…depois, no Perfil".
- O item "Permissões" do Perfil (passo 6) abre esta mesma tela.

### Recaída sobre um check-in: restaurar ao desfazer (decisão do responsável, 04/11/2026)

- **O problema:** com "Sem recaída" ontem e recaída registrada hoje para
  ontem, o check-in de ontem virava "recaída", e o "Desfazer" apagava os dois.
  O "Sem recaída" original sumia do histórico.
- **Decisão (revisão do PR #18):** ao registrar recaída para um dia que já
  tinha check-in, guardar a resposta anterior e restaurá-la no "Desfazer".
- **Migração 004** (`drizzle/0003_check_in_previous_answer.sql`): três
  colunas nulas em `check_ins`, `previous_answer`, `previous_source` e
  `previous_answered_at`, só com `ALTER TABLE ... ADD`. Sem CHECK, para não
  recriar tabela. Passa no teste das tabelas filhas.
- **Repositório:**
  - recaída (pelo check-in ou por "Registrar recaída") sobre outra resposta
    guarda resposta, origem e horário; sobre outra recaída, mantém o que já
    estava guardado;
  - "Sem recaída" por cima de uma recaída não guarda nada;
  - desfazer (pelos dois caminhos) apaga a recaída e restaura a resposta
    guardada, ou apaga o check-in se não havia nenhuma. Desfazer de novo apaga
    a resposta restaurada;
  - as três colunas andam juntas: guardada pela metade, o desfazer recusa e a
    transação volta.
- Na tela, o mesmo vale para hoje: "Sem recaída", "Registrar recaída" e
  "Desfazer" voltam a "Hoje: sem recaída.".
- Textos do PR #18 aprovados pelo responsável.

### Testes e aparelho

- **438 testes no total:**
  - `src/domain/overview.test.ts` (13);
  - `__tests__/home.test.tsx` (14): estado vazio, ordem dos cards, pausada,
    check-in e desfazer (R7), "Tive uma recaída", recaída para ontem e
    desfazer (R8), dia do início só com "hoje", substituir "Sem recaída",
    uso somado, dia reprovado, permissões e volta com o uso, texto da recusa
    fora do onboarding;
  - `choiceDialog` (3).
- Mutação de controle, cada uma derrubando ao menos um teste:

| # | Mutação | Falhas |
|---|---|---|
| H1 | Desfazer a recaída de ontem desfaz a de hoje | 1 |
| H2 | "Registrar recaída" oferece dias que já têm recaída | 4 |
| H3 | Sem recarregar ao ganhar o foco | 1 |
| H4 | Uso soma apps fora da lista | 2 |
| H5 | Sem mensagem de apoio | 4 |
| H6 | Mostra compulsão pausada | 1 |
| R1 | Desfazer sempre apaga o check-in (comportamento antigo) | 5 |
| R2 | Segunda recaída perde a resposta guardada | 1 |
| R3 | Restaura sem limpar a resposta guardada | 3 |

- **Depois da revisão: 445 testes** (5 novos no repositório, 1 de tela para
  "ontem Sem recaída → recaída para ontem → Desfazer → volta Sem recaída" e a
  volta de "Hoje: sem recaída." no teste de hoje).
- **No S22, migração 004 sobre o banco existente:** com o app aberto pelo
  Metro, o banco passou a 4 migrações, com onboarding concluído, 2
  compulsões e a recaída de hoje preservados. No fluxo temporário, "Sem
  recaída" → "Registrar recaída" → "Desfazer" voltou a "Hoje: sem recaída.";
  no banco, o check-in ficou `no_relapse` com as três colunas nulas. Sem erro
  de JavaScript no `logcat`.

- **No S22** (tema escuro, fonte no máximo), com um fluxo Maestro temporário
  (fora do repositório), a partir da etapa de motivação:
  1. "Começar" levou ao Início: vídeos curtos e depois conteúdo adulto, os
     dois com "0 dias" e "Próximo marco: 1 dia"; vídeos curtos com "O
     acompanhamento do tempo ainda não está ativo.";
  2. "Sem recaída" mostrou "Hoje: sem recaída.", e "Desfazer" voltou a "Como
     foi hoje?" (R7);
  3. "Registrar recaída" no dia do início abriu o diálogo só com "Cancelar" e
     "Registrar"; "Registrar" mostrou a mensagem de apoio e "Hoje: recaída
     registrada.";
  4. "Ver permissões" → "Permitir" no acesso a dados de uso → "Voltar": o
     card passou a "0 min de 60 hoje";
  5. no banco: check-in e recaída de hoje gravados, sem erro de JavaScript no
     `logcat`.
- **Não conferido no aparelho:** a recaída para ontem (R8), porque o início
  foi hoje e "ontem" ainda não é oferecido. Coberta em Jest; fica para o
  roteiro manual.
- O fluxo Maestro do repositório continua desatualizado (passo 7). Ele também
  procura o texto antigo do Início ("Seu dia aparece aqui"), que saiu.
- **Maestro:** `takeScreenshot` não aceita caminho fora da pasta de saída
  dele. Para guardar capturas, usar `adb exec-out screencap -p > arquivo.png`
  entre fluxos curtos.

## Fase 3 · Passo 6 · Perfil (05/11/2026)

Nenhuma biblioteca nova. Branch `fase3/perfil`.

### Campos do onboarding reaproveitados (`src/features/setup/`)

- As etapas 3, 4 e 5 viraram componentes controlados (`value` e
  `onChange`), usados pelo onboarding e pelo Perfil:
  - `ShortVideoFields`: apps e limite;
  - `AbstinenceFields`: início da streak (opcional, `showStart`) e apps de
    risco com as declarações;
  - `CheckInTimeField`: horário do check-in com a explicação;
  - `TriggerFields`: horários, dias e sentimentos;
  - `MotivationField`: campo, exemplos e contador.
- Cada um vem com as funções de carregar, validar e gravar
  (`loadShortVideoSetup`, `getShortVideoProblem`, `saveRiskApps`,
  `loadTriggers`, `saveTriggers`…) e o texto de cada problema.
- `useAppTargets`: a lista de apps instalados, num lugar só.
- **Pré-marcação dos sugeridos:** passou de um efeito com `setState` para um
  valor calculado no render (`preselectShortVideoApps`, `preselectRiskApps`).
  A regra `react-hooks/set-state-in-effect` do lint recusa o efeito, e o valor
  calculado faz o mesmo: enquanto a lista não foi escolhida (`null`), mostra
  os sugeridos instalados.
- Os textos continuam no namespace `onboarding`. Os 25 testes das etapas
  passaram sem mudança depois da extração.

### Telas (`app/edit/`, `src/features/profile/`)

- **Perfil** (`app/(tabs)/profile.tsx`), em duas seções:
  - **Minhas escolhas:** "O que você quer mudar" (com as escolhas atuais),
    "Apps e limite" (com o limite), "Apps de risco", "Horário do check-in"
    (com o horário), "Gatilhos" e "Minha motivação". Os itens de cada
    compulsão só aparecem se ela está ativa;
  - **O app:** "Permissões" (abre `/permission-status`, pedido da revisão do
    PR #17), "Sobre o app", os dois itens de desenvolvimento e "Apagar meus
    dados".
  - Recarrega ao ganhar o foco, depois de cada edição.
- **Edição** (`EditScreen`): título, campos, "Salvar" (desabilitado com o
  motivo à vista) e "Cancelar". Só grava ao salvar; "Cancelar" e o Voltar do
  Android descartam.
- **Rotas** em `app/edit/` (`/edit/compulsions`, `/edit/add-compulsion`,
  `/edit/short-videos`, `/edit/risk-apps`, `/edit/check-in`,
  `/edit/triggers`, `/edit/motivation`), com um `_layout` próprio e um só
  `Stack.Screen name="edit"` nas rotas protegidas. Uma pasta `app/profile/`
  teria o mesmo caminho da aba (`/profile`).
- **O que você quer mudar:**
  - um cartão por compulsão, com "Acompanhando" e "Remover", ou "Não
    acompanhado" e "Adicionar";
  - remover pede confirmação, porque apaga o histórico (cascata);
  - com uma só, "Remover" fica desabilitado, com o motivo (o mesmo
    `getCompulsionChoiceProblem` do onboarding);
  - "Adicionar" abre `/edit/add-compulsion?type=…` com a configuração do
    onboarding. **Nada é gravado antes do "Salvar"**, então cancelar não deixa
    compulsão pela metade. O tipo da rota é validado por `isCompulsionType`
    (novo, no domínio).
- **Apps de risco:** sem a pergunta do início da streak (a spec não lista o
  início entre o que se edita no Perfil).
- **Apagar meus dados:** duas confirmações do sistema ("Continuar", depois
  "Apagar tudo", destrutivo); `deleteAllData()`, depois
  `onboardingProgress.setStep(null)` e `onboardingStatus.setCompleted(false)`.
  As rotas protegidas levam às boas-vindas (pendência herdada da Fase 2).

### "Há N dias" ao adicionar pelo Perfil (decidido na revisão do PR #19)

- A spec 02 (4.3) diz que uma compulsão adicionada pelo Perfil "começa no dia
  em que é adicionada". Ao adicionar conteúdo adulto, a pergunta "Desde quando
  você está sem recair?" continua, e "há N dias" conta a partir do dia em que
  ela é adicionada, como o "Começar" do onboarding. **O responsável decidiu
  manter a pergunta.**
- Para combinar com isso, o texto da tela de adicionar ficou diferente por
  opção (`profile:add.body.*`):
  - vídeos curtos: "Ajuste do seu jeito. A contagem começa a partir de hoje.";
  - conteúdo adulto: "Ajuste do seu jeito. A contagem começa hoje, a não ser
    que você informe que já está sem recair há alguns dias."
- Os dois testes de adicionar conferem o texto de cada opção (mutação P7:
  mostrar sempre o texto de vídeos curtos derruba 1 teste). Os demais textos
  do PR #19 foram aprovados.

### Testes e aparelho

- **463 testes no total:** `__tests__/profile.test.tsx` (17) e
  `isCompulsionType` no domínio.
- Mutação de controle, cada uma derrubando ao menos um teste:

| # | Mutação | Falhas |
|---|---|---|
| P1 | "Apagar meus dados" não zera o onboarding | 1 |
| P2 | Segunda confirmação ignorada | 1 |
| P3 | Deixa remover a última compulsão | 1 |
| P4 | Ignora o "há N dias" ao adicionar | 1 |
| P5 | "Salvar" não grava | 7 |
| P6 | Remove sem confirmar | 1 |
| P7 | Texto de vídeos curtos também ao adicionar conteúdo adulto | 1 |

- **No S22** (tema escuro, fonte no máximo), com fluxos Maestro temporários:
  1. **R8 no aparelho, com o início em 04/11 e hoje 05/11:** "Registrar
     recaída" mostrou "Ontem" e "Hoje"; "Ontem" deu a mensagem de apoio e,
     no banco, o check-in de 04/11 virou `relapse` com `previous_answer =
     no_relapse`. "Desfazer" voltou o check-in a `no_relapse`, sem recaída
     (restauração do PR #18);
  2. Perfil: "Apps e limite" → 90 min → "Salvar" mostrou "Limite de 90 min
     por dia" no item;
  3. "Remover" vídeos curtos, depois "Adicionar": os quatro sugeridos vieram
     pré-marcados e foi gravado com início hoje;
  4. "Remover" conteúdo adulto (os check-ins dele sumiram) e "Adicionar" com
     "há 5 dias" e "Não" para X e Reddit: início em 31/10, `initial_streak_days
     = 5`, declarações gravadas, e o Início mostrou "5 dias";
  5. "Permissões" abriu a tela de permissões;
  6. **R11:** "Apagar meus dados" → "Continuar" → "Apagar tudo" levou às
     boas-vindas, com todas as tabelas vazias e `settings` no padrão;
     `am force-stop` e reabrir: continuou nas boas-vindas;
  7. sem erro de JavaScript no `logcat`.
- Cuidado com fluxos Maestro em telas de cartões iguais: `text: Remover,
  index: 1` tocou no segundo cartão (vídeos curtos), porque a ordem nessa tela
  é a de `COMPULSION_TYPES` (conteúdo adulto primeiro).

## Fase 3 · Passo 7 · Maestro e roteiro manual (07/11/2026)

### Os quatro fluxos (spec 02, seção 4.10)

O `onboarding-e-abas.yaml` da Fase 2 (onboarding vazio) saiu: o que ele
conferia (as quatro abas, reabrir no Início, o "Sobre") foi para o fluxo (a).
Todos apagam os dados do app de desenvolvimento (`clearState`).

| Arquivo | O que faz | Roteiro |
|---|---|---|
| `a-onboarding-completo.yaml` | As 7 etapas com as duas opções: "Continuar" desabilitado com o motivo na etapa 2 e sem as declarações dos apps de risco na etapa 3; sugeridos pré-marcados; 45 min; "há 3 dias"; X "Não" e Reddit "Sim"; 20h–22h, 22h–24h e a faixa 23:30–01:00 (seis toques de 5 min no início da faixa nova, que começa em 23h–01h); fim de semana; "Agora não" nas três permissões. Resumo com "Horários: 20h–01h". Início com os dois cards ("3 dias", "Próximo marco: 7 dias"; "0 dias", "Próximo marco: 1 dia"; uso inativo). As quatro abas, reabrir no Início e o "Sobre" | R2, R5, R6 |
| `b-retomar-onboarding.yaml` | Fecha o app na etapa 4 e reabre: volta na etapa 4, com 90 min e os apps da etapa 3. Volta à etapa 2, tenta tirar vídeos curtos ("Manter" desiste), tira de vez ("Tirar"), e a configuração dela some | R3, R4 |
| `c-check-in-e-recaida.yaml` | "Sem recaída" e "Desfazer"; recaída para ontem (1 dia, "Próximo marco: 3 dias", mensagem de apoio) e "Desfazer"; "Sem recaída", recaída para hoje (0 dias) e "Desfazer" devolve o "Sem recaída"; reabrir mantém a resposta | R7, R8 |
| `d-apagar-dados.yaml` | Desiste na primeira e na segunda confirmação (nada apagado); depois apaga: boas-vindas, sem "Voltar"; reabrir continua nas boas-vindas | R11 |

Subfluxos em `.maestro/subflows/` (o `maestro test .maestro` não entra em
subpastas, conferido: só os quatro rodaram):
- `abrir-app.yaml`: o link do dev client e o menu dele;
- `onboarding-curto.yaml`: só conteúdo adulto, "há 3 dias" (para "ontem" já
  estar no período), sem apps de risco; usado por (c) e (d).

Seletores descobertos (`maestro hierarchy --compact` mostra o que o Maestro
vê):
- Na etapa 3, **conteúdo adulto vem antes de vídeos curtos**, e as duas listas
  têm os mesmos apps. O estado ajuda a separar: o Instagram marcado só existe
  em vídeos curtos, e o X marcado só nos apps de risco.
- O cartão de opção da etapa 2 é lido como título e descrição juntos: para o
  estado, `text: "Vídeos curtos e redes sociais,.*"` com `checked`.
- Declarações: `text: Não` com `below:` na pergunta do app.
- O "Voltar" do onboarding fica no fim da rolagem: `scrollUntilVisible` antes.
- Os botões dos diálogos podem vir em maiúsculas: `ONTEM|Ontem`.
- Depois de voltar do "Sobre", o Perfil continua rolado até embaixo.

**Execução no S22 (`npm run e2e`): 4/4 aprovados em 11m28s** ((a) 4m03s,
(b) 2m10s, (c) 2m33s, (d) 2m41s). Antes, cada fluxo sozinho, também
aprovado. As falhas durante a escrita (o Instagram desmarcado da lista de
risco, o "Voltar" fora da tela, o cartão com a descrição) mostraram que os
fluxos acusam quando a tela não bate. Três tentativas caíram no AP4 (abaixo).

### Roteiro R1 a R13 (spec 02, seção 6)

O responsável executou no S22, com as instruções passo a passo, R1, R2, R9,
R12 e R13, e confirmou em 07/11/2026: "Executei, tudo ok". O resto foi
coberto pelos fluxos Maestro, que rodam no mesmo aparelho.

| # | Como foi verificado | Resultado |
|---|---|---|
| R1 | Responsável: "Não" → tela de bloqueio; fechar pelo multitarefa e reabrir → boas-vindas | ✅ |
| R2 | Responsável (motivos com "Continuar" desabilitado) e fluxo (a) | ✅ |
| R3 | Fluxo (b): fechado na etapa 4, reabre na etapa 4 com as respostas das etapas 1 a 3 | ✅ |
| R4 | Fluxo (b): aviso ao tirar vídeos curtos; a configuração dela some | ✅ |
| R5 | Fluxo (a): 20h–22h, 22h–24h, 23:30–01:00 e fim de semana; resumo "Horários: 20h–01h" | ✅ |
| R6 | Fluxo (a): um card por opção, "3 dias" e "0 dias", com o próximo marco | ✅ |
| R7 | Fluxo (c): "Sem recaída" → "Desfazer" → "Como foi hoje?" | ✅ |
| R8 | Fluxo (c): recaída para ontem → 1 dia e mensagem de apoio (também no passo 6) | ✅ |
| R9 | Responsável no Perfil: limite, check-in, motivação e gatilho; reabrir mantém. No banco: limite 45, check-in 1290 (21h30, o padrão é 1260), motivação gravada às 11:25 | ✅ |
| R10 | Passo 2 (02/11): migração 002 sobre o banco da Fase 2 no S22. As 003 e 004 também foram aplicadas sobre banco existente no aparelho (passos 4 e 5); hoje, 4 migrações | ✅ |
| R11 | Fluxo (d) e passo 6 | ✅ |
| R12 | Responsável: tema escuro e fonte no máximo nas etapas e no Início; o teclado não cobre a motivação | ✅ |
| R13 | Responsável leu os textos (já aprovados nos PRs de cada passo) | ✅ |

### Ponto para a Fase 4: a Activity é recriada quando a fonte muda

- No `logcat`, durante o R12, o mesmo processo rodou o `"main"` três vezes
  (rootTag 1, 11 e 21, às 11:23, 11:24 e 11:25). Nas duas últimas, o React
  Navigation avisou com `console.error`: "configured linking in multiple
  places" e "multiple navigation containers consuming the shared imperative
  routing queue".
- **Causa provável:** o `configChanges` da `MainActivity` (gerado pelo Expo)
  não inclui `fontScale`, então o Android recria a Activity quando o tamanho
  da fonte muda. O JavaScript continua o mesmo e monta a raiz de novo antes de
  a antiga sair. Coincide com o R12 (o responsável estava nas Configurações e
  a fonte voltou a 1.15), mas não reproduzi: mudar a fonte é configuração do
  aparelho.
- Não travou nem apareceu nada na tela ("tudo ok"). São avisos do modo de
  desenvolvimento.
- **A ver na Fase 4** (quando o `android/` ganha o módulo nativo): incluir
  `fontScale` (e `density`) no `configChanges` por um config plugin, ou
  confirmar que a recriação não quebra a navegação. Testar mudando a fonte
  com o app aberto.

### Critérios de aceite da Fase 3 (spec 02, seção 7)

| Critério | Evidência | |
|---|---|---|
| Onboarding com as 7 etapas, validações e textos revisados | Passo 4 (PRs #15 a #17, textos aprovados); fluxo (a); R2 e R13 | ✅ |
| Progresso salvo e retomado (R3) | Fluxo (b); testes do passo 4 | ✅ |
| Bloqueio de menores (R1) | Responsável no S22; testes do passo 4 | ✅ |
| Migração 002 em Jest e no aparelho (R10) | `migrations.test.ts` (com a mutação D1); S22 no passo 2 | ✅ |
| Streak, marcos, check-in, recaída e faixas em `src/domain/`, testados | Passo 1 e `overview.ts` (passo 5), com mutação de controle | ✅ |
| Início com os dois cards, check-in, desfazer e recaída | Passo 5 (PR #18); fluxos (a) e (c) | ✅ |
| Perfil com edição de tudo e "Apagar meus dados" | Passo 6 (PR #19); R9; fluxo (d) | ✅ |
| Nenhum termo explícito e nenhum texto fixo | `npm run lint` (regra de texto bruto); R13 | ✅ |
| Pendências herdadas (4.9) | Etapa e respostas salvas: fluxo (b). Sem "Voltar" na primeira tela: fluxos (a) e (d). Teclado na `Screen`: passo 4 e R12. "Apagar" zera o onboarding: fluxo (d). `isAppRoleAllowed`: passo 2 (mutação D2) | ✅ |
| Quatro fluxos Maestro no S22 | `npm run e2e`: 4/4 | ✅ |
| Roteiro R1 a R13 com o responsável | Tabela acima | ✅ |
| `lint`, `typecheck` e `test` no CI; `NOTAS-APP.md` | 32 suítes, 463 testes; CI do PR do passo 7; este arquivo | ✅ |

**Fase 3 pronta para revisão no chat de planejamento.** Pontos para as
próximas fases, além dos já registrados na Fase 2: o AP4 (verificação de
desenvolvedor nas instalações pelo `adb`) e a recriação da Activity quando a
fonte muda (acima).

## Fase 4 · Leitura da spec 03 (07/11/2026)

Spec: `docs/specs/spec-03-monitoramento-alertas-emergencia.md`. Documentos de
partida (PR #21): spec 03 v0.1, doc 01 v0.8 e doc 02 v0.7. Lidos também o
relatório de viabilidade (seções 6.2, 7 e 9.6) e o `prototype/NOTAS.md` (sem
os achados da VPN, A6 a A8, fora do escopo pela D6).

Doze pontos levantados na leitura da v0.1. O responsável aceitou as propostas,
com dois ajustes, e as incorporou na **spec 03 v0.2** (no mesmo PR #21):

| # | Ponto | Decisão | Onde na spec |
|---|---|---|---|
| 1 | Notificação de recomeço | Dia seguinte à quebra: às 9h se o celular estiver em uso; bloqueado, no primeiro desbloqueio depois das 9h. Sem a permissão de uso (nenhum serviço rodando para perceber o desbloqueio), sai às 9h. **Ajuste do responsável:** recaída registrada hoje para ontem **não gera** recomeço (o usuário acabou de ver a mensagem de apoio). Quebra nas duas compulsões no mesmo dia: uma só. "Desfazer" a quebra cancela o recomeço agendado | 5.4, Recomeço |
| 2 | Pausa de 5 min do "Continuar" | Vale para a **compulsão inteira**, em todos os apps de risco dela, como as contagens | 5.2 |
| 3 | App nas duas listas | A tela é da compulsão que **atingiu primeiro o seu limite naquele dia**. Quando ela para de interromper (dia reprovado, alertas ou telas encerrados), a outra passa a valer naquele app, se as regras dela pedirem tela | 5.2 |
| 4 | Tela própria (Activity) como reserva | A sobreposição e a Activity dependem da mesma permissão; sem ela, só a notificação. Com a sobreposição escondida por outro app (I-25), tentar a Activity **uma vez** antes do recuo progressivo | 5.3 |
| 5 | Preventivas: casos-limite | Mais de 4 faixas no dia: as 4 primeiras em ordem de horário. Faixas cobrindo o dia todo: nenhuma preventiva | 5.4 |
| 6 | M16, mudar a fonte com o app aberto | Além de não recriar a tela, o texto precisa acompanhar o novo tamanho. A medir no passo 1; se o React Native não aplicar na hora, voltar com as opções | 7, M16 |
| 7 | Lista de permissões permitidas | Entra a permissão própria do app `<pacote>.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` (vem do AndroidX). As três do dev client (`ACCESS_NETWORK_STATE`, `ACCESS_LOCAL_NETWORK`, `CHANGE_WIFI_MULTICAST_STATE`) só na variante de desenvolvimento; prévia e produção pela lista estrita | 5.8 |
| 8 | Agendamento sem alarme exato | **Ajuste do responsável:** `AlarmManager` em modo inexato que dispara também em economia profunda (`setAndAllowWhileIdle`), **sem WorkManager**. Tolerância de 15 min; em economia profunda o atraso pode ser maior, e isso é aceito | 5.4 |
| 9 | AP4 e o relatório 9.5 | O relatório diz que a instalação por `adb` não é afetada, mas o S22 recusou instalações em 07/11 (AP4). Investigar pela documentação oficial e trazer os passos; registrar pacotes no Play Console é ação do responsável. Divergência em DV2 | 5.12 |
| 10 | Chamada recebida com a tela de interrupção aberta | A tela nunca cobre uma chamada: sai e volta depois, se ainda fizer sentido. Sem permissão nova (o estado da chamada vem do `AudioManager`). Novo item **M20** no roteiro | 5.3; 7, M20 |
| 11 | Kwai | Confirmar no S22 os pacotes dos apps instalados; se algum não estiver (ex.: Kwai), registrar quais foram confirmados | 5.1 |
| 12 | Doc 01 v0.8 citava o doc 02 como v0.6 | Corrigido pelo responsável no próprio doc 01 v0.8 (agora cita a v0.7) | — |

**Próximo:** passo 1 (base nativa) na branch `fase4/base-nativa`, depois do
merge do PR #21.

## Fase 4 · Passo 1 · Base nativa (07/11/2026)

Branch `fase4/base-nativa`. Escopo da spec 03 (seção 6, passo 1): módulo
`modules/monitoring-android/` a partir do protótipo (sem VPN), serviço, receptor
de boot, `fontScale` no `configChanges`, manifesto com a lista de permitidas e a
investigação do AP4.

### Documentação oficial conferida (07/11/2026)

- **Tipos de serviço em primeiro plano** (developer.android.com, "Foreground
  service types"): `specialUse` exige `FOREGROUND_SERVICE_SPECIAL_USE`, não tem
  pré-requisito em tempo de execução nem limite de tempo, e pede a `<property>`
  `PROPERTY_SPECIAL_USE_FGS_SUBTYPE`, lida na revisão do Play Console. Os tipos
  proibidos de iniciar pelo `BOOT_COMPLETED` (apps para Android 15+) são
  `dataSync`, `mediaPlayback`, `mediaProjection`, `phoneCall`, `camera` e
  `microphone`: o `specialUse` não está na lista.
- **Início em segundo plano** ("Restrictions on starting a foreground service
  from the background"): `ACTION_BOOT_COMPLETED`, `ACTION_LOCKED_BOOT_COMPLETED`
  e `ACTION_MY_PACKAGE_REPLACED` estão entre as exceções. Ter
  `SYSTEM_ALERT_WINDOW` só vale como exceção no Android 15+ com uma sobreposição
  visível naquele momento.
- **Módulos locais do Expo** (docs.expo.dev, "Get started"): ficam em
  `modules/` e o autolinking os encontra sozinho. Conferido com
  `npx expo-modules-autolinking resolve --platform android`: aparece
  `monitoring-android`, classe `br.com.quedo.monitoring.MonitoringModule`.
- **`AppOpsManager`**: `unsafeCheckOpNoThrow` ficou obsoleto na API 36, que
  voltou a recomendar `checkOpNoThrow`. O código escolhe por versão.

### O que veio do protótipo e o que mudou

| Protótipo (`lab-monitoring`) | App (`monitoring-android`) |
|---|---|
| `UsageReader.getUsageTodayFromEvents` e `currentForegroundPackage` | `UsageTimeline` (Kotlin puro, testado em JUnit) + `UsageReader` (só a conversa com o Android). Uma passada só devolve o total do dia e o app na tela |
| Lia os eventos a partir da meia-noite | **Borda do dia explícita:** lê 24 h antes da meia-noite e corta cada intervalo em `[início do dia, agora]`. Um app aberto antes da meia-noite conta só a parte de hoje (o protótipo perdia esse uso) |
| Tela inicial contada como app (I-8) | **Lançadores fora:** pacotes que respondem a `MAIN`/`HOME` com prioridade >= 0 (o `FallbackHome` das Configurações fica de fora; ver "No aparelho"), com o `<queries>` correspondente |
| `startOfToday` com `Calendar` | `DayBoundary` com `java.time` (`atStartOfDay`), igual a `src/domain/day.ts`: dia de 23 e 25 horas e meia-noite inexistente (04/11/2018) testados em JUnit. Os vetores compartilhados com o Jest entram no passo 3 |
| `UsageLimitService` com as regras do A2 a A5 | `MonitoringService` só com o laço de verificação (20 s, como no protótipo) e o **contador de verificações**. As regras entram no passo 3; o acúmulo incremental e o desconto do tempo diante da tela, nos passos 3 e 4 |
| `LimitConfig` | `MonitoringState`: ligado ou não, criações do serviço, verificações, último boot e o resultado. Nada que identifique app ou compulsão |
| `BootReceiver` com `EventLog` | Mesmo gatilho (`BOOT_COMPLETED` e `MY_PACKAGE_REPLACED`); só religa com o monitoramento ligado **e** o acesso ao uso concedido; grava o resultado no estado (os eventos com identificador vêm no passo 2) |
| VPN, `BrowserSessionTracker`, `HIDE_OVERLAY_WINDOWS`, log de laboratório, iOS | Fora (D6 e spec 03, seção 5.1). O módulo declara só `android` no `expo-module.config.json` |
| Textos fixos no Kotlin | Mínimo neutro em `res/values/strings.xml` (canal "Proteção", "Quedo", "Proteção ativa."). Os definitivos chegam pelo `configure` no passo 2 |

O `getMonitoring()` **continua devolvendo o falso** neste passo: a troca pelo
nativo muda o onboarding e o Início (permissões reais), que é o passo 7. Para
conferir a base no aparelho, há uma tela só de desenvolvimento
(`app/dev-monitoring.tsx`, Perfil → "Monitoramento (base)"), que vira parte das
ferramentas de teste do passo 8.

### Permissões declaradas pelo módulo

`PACKAGE_USAGE_STATS`, `SYSTEM_ALERT_WINDOW`, `FOREGROUND_SERVICE`,
`FOREGROUND_SERVICE_SPECIAL_USE`, `POST_NOTIFICATIONS` e
`RECEIVE_BOOT_COMPLETED`, todas da lista da spec 03 (5.8). Nenhuma fora dela.

### Lista de permitidas (`scripts/check-manifest.js`)

- Permitidas: as oito da spec 03 (5.8) e a `<pacote>.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`
  do próprio pacote do manifesto.
- Só no pacote `.dev`: `ACCESS_NETWORK_STATE`, `ACCESS_LOCAL_NETWORK` e
  `CHANGE_WIFI_MULTICAST_STATE`.
- Proibidas, somadas às anteriores: `QUERY_ALL_PACKAGES`, `SCHEDULE_EXACT_ALARM`,
  `USE_EXACT_ALARM` e `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`.
- A variante sai do atributo `package` do manifesto mesclado. Sem ele, vale a
  lista estrita.
- Mutação de controle: com a checagem da lista desligada, 5 dos 13 testes
  falham.

### `fontScale` e `density` no `configChanges`

Config plugin `plugins/with-font-scale-config-changes.js` (testado em Jest).
Depois do prebuild, o `AndroidManifest.xml` gerado traz
`...|assetsPaths|fontScale|density`.

### Testes JUnit

- 15 testes JUnit (borda do dia, reconstrução do uso e lançadores).
- `junit:junit:4.13.2` só como `testImplementation` do módulo: não vai para o
  APK. É a biblioteca de testes padrão do Android.
- Comando (depois do prebuild): `cd android && gradlew.bat :monitoring-android:testDebugUnitTest`.
  Resultado em `modules/monitoring-android/android/build/test-results/`.
- **Só localmente, por enquanto.** No CI, o módulo precisaria do projeto
  `android/` gerado e do Gradle do Expo (prebuild + download do Android SDK).
  A decisão sobre o CI fica para o passo 3, quando os vetores compartilhados
  entram e o JUnit passa a ter mais peso (spec 03, seção 5.13).

### Para o passo 4: justificativa do `specialUse` (pedido do responsável, 07/11/2026)

Quando a tela de interrupção entrar (passo 4), atualizar a justificativa do
`specialUse` em dois lugares:
- a `<property android:name="android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE">`
  do `modules/monitoring-android/android/src/main/AndroidManifest.xml`;
- `docs/rascunhos/play-console-justificativas.md` (seções 2 e 3).

O texto atual fala só do limite diário e do lembrete. Precisa mencionar
também **a tela de pausa** (a interrupção sobre o app) e **os apps que o
usuário escolheu como de risco** (o limite de 10 minutos por app), porque o
revisor do Google compara o que está declarado com o comportamento do app.

### AP4: resultado da investigação (spec 03, seção 5.12)

- **Documentação oficial** (FAQ da verificação de desenvolvedor,
  developer.android.com/developer-verification/guides/faq, lido em 07/11/2026):
  "As a developer, you are free to install apps without verification with
  ADB", e o período de espera do fluxo avançado "does not apply to ADB
  installs". Ou seja, o desenho oficial é que a instalação pelo `adb` não
  precise de registro, como diz o relatório (seção 9.5).
- **Registrar `.dev` e `.preview` no Play Console não resolve nem é
  necessário:** o registro serve à distribuição (lojas e instalação direta) e
  exige provar a posse da chave de assinatura do pacote. Os builds de
  desenvolvimento são assinados com a chave de depuração da máquina, e o
  `.preview` nunca vai à loja. A FAQ não menciona nenhum registro para builds
  de desenvolvimento.
- **O que vimos em 07/11 é outra coisa:** a recusa veio do Play Protect
  (`Finsky`, `VerifyApps`), que não recebeu a resposta do serviço de
  verificação em 5 s e recusou por padrão (`Verification task timed out`). A
  regra oficial não muda isso; é uma falha de tempo da consulta, intermitente.
- **Conclusão:** não há ação no Play Console. Seguimos tentando de novo quando
  acontecer (AP4). Desligar "Verificar apps via USB" nas opções do
  desenvolvedor provavelmente evitaria a consulta, mas é configuração de
  segurança do aparelho e decisão do responsável; não recomendo sem
  necessidade, porque a falha é rara.
- A DV2 continua aberta só como registro: o relatório está certo quanto à
  regra; vale acrescentar a ele a nota da recusa por tempo esgotado.
- No build de hoje (13:52), a instalação pelo `adb` passou na primeira.

### No aparelho (S22)

- `installDebug` instalou às 13:52 (`dumpsys package`: as cinco permissões
  novas declaradas; `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_SPECIAL_USE` e
  `RECEIVE_BOOT_COMPLETED` concedidas na instalação, como é normal para
  permissões comuns).
- `npm run check:manifest`: os três manifestos mesclados do build de
  desenvolvimento passam (pacote `br.com.quedo.app.dev`).
- Tela "Monitoramento (base)": o módulo nativo responde; permissões lidas do
  sistema (as três negadas neste momento); `MY_PACKAGE_REPLACED` recebido às
  13:52:46, com o monitoramento desligado ("estava desligado").
- **Pacotes da Fase 3 confirmados no S22** (spec 03, 5.1): Instagram
  (`com.instagram.android`), TikTok (`com.zhiliaoapp.musically`), YouTube,
  Kwai (`com.kwai.video`), X e Reddit, todos instalados e achados pela
  consulta MAIN/LAUNCHER. O segundo pacote do TikTok
  (`com.ss.android.ugc.trill`, outra região da loja) não está instalado, como
  esperado.
- **Permissões e serviço (responsável, 14:11):** acesso ao uso e notificações
  concedidos pela tela; "Ligar o serviço" às 14:11:48. O `logcat` registrou
  `Background started FGS: Allowed ... uidState: TOP` (iniciado com o app na
  tela). `dumpsys activity services`: `isForeground=true`,
  `types=0x40000000` (`specialUse`), notificação no canal `monitoring`. 6
  verificações até 14:13:28, no ritmo de 20 s.
- **Lançadores (achado novo):** no S22, a intenção HOME devolve o One UI Home
  (prioridade 0) **e** `com.android.settings/.FallbackHome` (prioridade
  -1000), a tela de reserva do boot. A primeira versão descontava as duas, e
  o app de Configurações sumia do uso. Corrigido com `Launchers.select`
  (só prioridade >= 0), com teste JUnit. Depois da correção: "Config.: 2 min"
  na lista, One UI Home fora.
- **Morte do processo (I-31):** `run-as br.com.quedo.app.dev kill -9` às
  14:15:06 com o serviço ligado. O sistema recriou o processo e o serviço em
  ~6 s (pid novo, `restartCount=1`, de novo em primeiro plano). O estado em
  disco continuou: `serviceStarts` 1 → 2, verificações seguindo de 11 para 15
  em ~80 s.
- **Atualização do app com o monitoramento ligado:** a reinstalação das
  14:18:24 disparou o `MY_PACKAGE_REPLACED`, e o receptor religou o serviço
  sozinho (`lastBootResult = started`, `serviceStarts` 3, em primeiro plano).
- **M16, mudança de fonte com o app aberto:** a fonte foi de 1.15 para 2.0 às
  14:12:31 e voltou às 14:12:46. A janela da `MainActivity` é a mesma antes e
  depois (`Window{91d9c9f ...}` às 14:11:19, 14:12:35 e 14:12:44), no mesmo
  processo, e o Metro não registrou nenhum aviso do React Navigation: a
  Activity **não foi recriada**.
- **M16, confirmação do responsável:** o texto do app acompanhou o novo
  tamanho na hora. Com a Activity mantida (acima), o M16 está atendido.
- **M14, reinício do S22 (responsável, 07/11):** com o serviço ligado.
  `/proc/uptime` dá o boot por volta de 14:26:25; `boot_progress_enable_screen`
  às 14:27:29. O receptor recebeu o `BOOT_COMPLETED` e religou o serviço às
  14:28:59 (`Background started FGS: Allowed ... uidState: RCVR`), ~2,5 min
  depois de ligar, a mesma janela cega do A9. Estado em disco preservado
  (`active`, `serviceStarts` 4, verificações seguindo de 45),
  `lastBootResult = started`, serviço em primeiro plano. Os agendamentos do
  M14 entram no passo 5.

- **JUnit:** 15 testes (3 da borda do dia, 10 da reconstrução do uso, 2 dos
  lançadores), todos passando. Mutação de controle: sem o corte da
  meia-noite, 2 falham.

## Fase 4 · Passo 2 · Configuração e eventos (07/11/2026)

Branch `fase4/config-eventos`. Escopo da spec 03 (seção 6, passo 2):
`configure`, persistência em disco, eventos com identificador, importação
idempotente no JS e migração 005.

### Como ficou

```
banco (JS) ──buildMonitoringConfig──> configure(JSON) ──> ConfigStore (nativo, em disco)
nativo ──EventStore (arquivo, 1 JSON por linha, id único)──> getPendingEvents
JS: parseNativeEvents → importEvents (transação por evento) → acknowledgeEvents
```

- **Configuração** (`MonitoringConfig` em `src/monitoring/types.ts`, montada em
  `src/features/monitoring/config.ts`): versão; por compulsão, o tipo, o
  dia-base da streak e o último dia com check-in respondido; um limite somado
  por compulsão de vídeos; um limite de 10 min por app de risco, com a tela só
  onde o usuário declarou consumir; horário do check-in (só com abstinência
  ativa); preventivas (dias, até 4 horários já unidos, emoções); motivação; e
  os textos do nativo, do i18n (`src/i18n/pt-BR/monitoring.json`). Compulsão
  pausada fica de fora. Cresce a cada passo, com a versão.
- **Nativo:** `ConfigStore` guarda a última configuração válida
  (`ConfigValidation` confere versão, listas e textos; uma inválida é recusada
  com `ERR_INVALID_CONFIG` e a anterior fica). A notificação permanente e o
  nome do canal já usam os textos dela, com o `strings.xml` como reserva.
- **Eventos:** `EventLog` (Kotlin puro) grava um JSON por linha com `id`
  (UUID), `at`, `dayKey` (borda do dia do nativo) e `type`. Escrita por arquivo
  temporário e troca, para uma morte no meio não deixar o arquivo pela metade.
  Teto de 2000 eventos (os mais antigos saem). Neste passo o nativo só grava
  `service_started`, com a origem `app`, `boot`, `update` ou `restart` (sem
  intent: o sistema recriou o serviço). Os outros tipos entram nos passos 3 a
  7, e o JS já sabe importar todos.
- **Importação** (`repositories.monitoringEvents.importEvents`), um evento por
  transação, pulando os que já estão em `imported_events`:
  - `check_in_answered` → check-in com `source = 'notification'` e, na
    recaída, a recaída do dia, como pelo app (com o instante do evento);
  - `day_failed` → `day_states.failed` com o motivo;
  - `interruption_shown` → linha em `interruption_events` e
    `day_states.interruptions + 1` (nas duas mecânicas: contagem por
    compulsão, spec 03, 5.2);
  - `interruption_response` → completa a mesma linha (só a primeira resposta
    vale) e, no "Continuar", `continues + 1`;
  - os outros (`service_started`, `limit_reached`, `notification_sent`,
    `emergency_requested`, `permission_lost`) ficam só como importados;
  - evento de compulsão apagada: confirmado sem efeito. Evento que falha (ex.:
    reprovação na abstinência): confirmado sem efeito e contado, para não
    travar a fila. O JS registra só as contagens, sem dados.
- **Eventos malformados** (`parseNativeEvents`, campo a campo): não entram no
  banco, mas são apagados do nativo também.
- **Quando sincroniza** (`useMonitoringSync`, no layout raiz): ao abrir o app,
  ao voltar do segundo plano e 300 ms depois de qualquer gravação no banco.
  Uma rodada por vez. As gravações são percebidas por `observeRepositories`
  (`src/data/changes.ts`): toda função de repositório que não começa com
  `list`/`get` avisa depois de gravar. Um teste confere a lista de funções que
  gravam, para uma nova não passar despercebida.
- **"Apagar meus dados"** chama antes o `reset()` do nativo: para o serviço e
  apaga configuração, estado e eventos pendentes (spec 03, 4.4).

### Decisão: configuração e eventos já reais, permissões ainda falsas

`getMonitoring()` continua devolvendo o falso (as permissões reais mudam o
onboarding e o Início e são o passo 7). A sincronização usa
`getMonitoringSync()`, que no Android já é o nativo (`AndroidMonitoringSync`) e
nos testes e no iOS é o falso. Configuração e eventos não mudam nada que o
usuário veja, então dá para conferi-los no aparelho desde já. No passo 7 os
dois pontos viram um só.

### Migração 005 (`drizzle/0004_fase4_monitoring.sql`)

- Só `CREATE TABLE` (`interruption_events`, `emergency_sessions`,
  `imported_events`), sem `__new_`. Renomeada como as anteriores.
- CHECKs novos: resposta e origem e resultado dentro das listas, e resposta e
  horário (`responded_at`, `ended_at`) sempre juntos.
- `interruption_events` é filha de `user_compulsions`: entrou em
  `FIXTURE_ROWS`. O teste das tabelas filhas acusou a falta antes disso, como
  deve.
- `emergency_sessions` só ganha repositório no passo 6.

### Bibliotecas

- `org.json:json:20240303` só como `testImplementation` do módulo: o
  android.jar dos testes locais tem só esboços do `org.json`, que falham ao
  ser chamados. Não vai para o APK.

### Testes

- Jest (550 no total, 41 suítes): domínio das preventivas; leitura dos eventos; falso;
  adaptador nativo; montagem da configuração; sincronização (ordem,
  confirmação só depois de gravar, rodada única); aviso de gravações;
  importação; migração 005 (tabelas, restrições, cascata).
- JUnit (26): `EventLog` (id único, confirmação, persistência, teto, linhas
  ilegíveis) e `ConfigValidation`.
- Mutações de controle: sem a checagem de "já importado", 2 testes da
  importação falham; com o `acknowledge` sem apagar, 1 teste JUnit falha.

### No aparelho (S22)

- O Metro parado antes do build e subido depois (AP5): sem travar desta vez.
- `installDebug` às 15:05. Com o monitoramento ligado, a atualização gravou
  `service_started` com `origin: "update"` no arquivo de eventos.
- Ao abrir o app: a fila esvaziou, o evento apareceu em `imported_events` e a
  configuração chegou ao nativo (`quedo-monitoring-config.xml`) com os dados
  do responsável (duas compulsões, um limite de vídeos de 45 min com 4 apps, X
  e Reddit como risco com tela, check-in 21:30, preventivas e textos).
- Banco: as 5 migrações aplicadas sobre o banco com dados; compulsões, apps,
  gatilhos e motivação preservados.
- Canal da notificação permanente renomeado para "Acompanhamento", vindo da
  configuração.
- Morte do processo (`kill -9`): serviço recriado em ~3 s, evento com
  `origin: "restart"` pendente com o app fechado e importado ao abrir.
- Gravação no banco reenvia a configuração: "Sem recaída" no Início levou o
  `checkInAnsweredDayKey` a 2026-11-07; "Desfazer" o devolveu a nulo (estado
  do responsável restaurado).
- **Não testado no aparelho:** "Apagar meus dados" com o `reset()` do nativo
  (apagaria os dados de teste do responsável). Fica para o roteiro, junto com
  o fluxo (d) do Maestro.

### Comandos úteis

- Fila de eventos do nativo:
  `adb shell run-as br.com.quedo.app.dev cat files/quedo-monitoring-events.jsonl`
- Configuração guardada:
  `adb shell run-as br.com.quedo.app.dev cat shared_prefs/quedo-monitoring-config.xml`

## Fase 4 · Passo 3 · Regras do momento (08/11/2026)

Branch `fase4/regras`. Escopo da spec 03 (seção 6, passo 3): máquina de estados
da seção 5.2 no Kotlin, com vetores compartilhados e JUnit, e a borda do dia.
Mais o ajuste pedido pelo responsável no `EventLog`.

### Ajuste no `EventLog` (pedido do responsável, 08/11/2026)

Os eventos que mudam a streak (`day_failed` e `check_in_answered`) nunca saem
pelo teto de 2000. Acima do teto, saem os mais antigos dos demais. Só esses dois
tipos podem fazer o arquivo passar do teto, e são no máximo alguns por dia.

### Como ficou

```
verificação (20 s) → UsageAccumulator (só os eventos novos) → MomentRules.tick → ações
tela apareceu → MomentRules.shown · resposta → MomentRules.respond (passo 4)
```

- **`MomentRules.kt`:** a tabela da 5.2, com o estado num JSON. As ações são
  `limit_reached`, `show_interruption` (com `canIgnore` e `warnsEndOfDay`) e
  `day_failed`.
- **`UsageAccumulator.kt`:** o acúmulo incremental (correção do doc 02, 4.1).
  Lê só os eventos novos, repetindo os últimos 10 s, com impressões digitais
  para não contar duas vezes (sem isso, um PAUSED atrasado se perderia e o app
  contaria como aberto até a tela apagar). Já desconta o tempo diante da tela de
  interrupção (`suspend`/`resume`), que o passo 4 vai chamar. O `UsageTimeline`
  passou a usar a mesma conta, para não haver duas versões da regra do STOPPED.
- **`MomentRunner.kt`:** liga tudo ao serviço, com o estado em disco. Por
  enquanto, `limit_reached` vira só evento (a notificação é do passo 5) e
  `show_interruption` só fica registrado para a tela de desenvolvimento (a tela
  é do passo 4).
- **Vetores** em `src/domain/vectors/`: `moment-rules.json` (26 cenários) e
  `day-boundary.json` (8 casos, com horário de verão). O JUnit os recebe pelo
  `systemProperty` `quedo.vectors` do `build.gradle` e passa o estado por JSON a
  cada passo, para provar que sobrevive à morte do processo.

### Decisão: as regras também existem em TypeScript

A spec pede vetores "passando em JUnit e Jest" (seção 8). Para o Jest ter o que
rodar, `src/domain/momentRules.ts` repete as regras. **Não entra no bundle:
nenhum código do app importa esse arquivo.** Os vetores são o que impede as duas
versões de divergirem.

### Interpretações da spec

Casos 1, 2, 3, 5 e 6 aprovados pelo responsável na revisão do PR #24 (08/11/2026); o 4 mudou.

| Caso | O que ficou | Por quê |
|---|---|---|
| App nas duas listas, a primeira compulsão em pausa | A outra não entra no lugar | A spec só libera a outra quando a primeira "para de interromper" (dia reprovado, alertas ou telas encerradas); pausa não é isso |
| App nas duas listas, app de risco **não declarado** atingiu primeiro | A tela é da moderação | Quem nunca gera tela não "interrompe": senão, ninguém interromperia |
| As duas atingem o limite na mesma verificação | Vale o menor id de compulsão | A spec não define; precisava ser determinístico nos dois lados |
| Limite aumentado no meio do dia | **Mudou na revisão do PR #24:** ver "Aumento do limite só vale no dia seguinte", no passo 4 | |
| Abstinência, 3º "Continuar" | Encerra as telas, mas os avisos de 10 min de outros apps de risco seguem | A spec encerra só "a tela" |
| Aviso de que o 3º "Continuar" encerra a meta | Só na moderação | Está só na tabela da moderação |

### CI do JUnit (decisão pendente desde o passo 1)

Novo workflow `android-unit.yml`: gera o `android/` e roda só
`:monitoring-android:testDebugUnitTest`, sem compilar o C++ nem o APK. Só dispara
quando mudam `modules/**` ou `src/domain/vectors/**`, porque leva bem mais que o
CI principal.

### Testes

- Jest: 587 no total (37 novos: 26 cenários e 8 casos da borda do dia, nos vetores, mais a tela de desenvolvimento).
- JUnit (42): vetores, `UsageAccumulator` (11), `EventLog` (8, com os 2 do teto).
- **Mutações de controle**, cada uma derruba testes:
  - Kotlin: tela de quem atingiu por último; sem pausa; tela na mesma verificação
    do aviso; sem zerar no dia novo; acumulador sem crédito;
  - `EventLog` sem a proteção da streak (2 falham);
  - TypeScript: tela de quem atingiu por último (5 falham); sem pausa (4 falham);
  - acumulador sem deduplicar: **a primeira versão do teste não pegava**, porque
    repetia só o PAUSED. Reforçado para repetir o RESUMED também, dentro da
    janela de 10 s.

### No aparelho (S22, 08/11)

- Com o limite de teste de 1 minuto, YouTube aberto às 12:25:12: `limit_reached`
  às 12:26:28, e o pedido de tela às 12:26:48, na verificação seguinte (20 s).
- `kill -9` com o limite já atingido: serviço de volta em ~4 s, estado lido do
  disco (mesmo `reachedAt`), sem repetir o `limit_reached`, e o evento `restart`
  gravado.
- Atualização do app com o monitoramento ligado: `origin: "update"`.
- Ao abrir o app: fila de eventos zerada. Limite de teste desligado no fim.
- **Não dá para testar no aparelho ainda:** respostas da tela, pausa, reprovação
  e app nas duas listas (precisam da tela do passo 4). Estão cobertos pelos
  vetores nas duas linguagens.

### Ferramenta de teste

"Usar limite de 1 minuto" na tela de desenvolvimento (`setTestLimit`). O nativo
ignora em build não depurável (`FLAG_DEBUGGABLE`). Adiantado do passo 8 porque,
sem ele, conferir a regra exigiria 45 minutos de uso real.

### Problemas

- **AP3 de novo:** `installDebug` parado por mais de 10 min com o `adb` travado.
  Resolvido pelo procedimento registrado (matar o `adb.exe`, `adb start-server`,
  `adb install -r`).
- O AP5 não voltou com o Metro parado antes do build.

## Fase 4 · Passo 4 · Tela de interrupção (08/11/2026)

Branch `fase4/tela-interrupcao`.

### Aumento do limite só vale no dia seguinte (decisão do responsável, 08/11/2026)

Revisão do PR #24: aumentar o limite de vídeos curtos só vale a partir do dia
seguinte; diminuir vale na hora. Na tela de edição, um aumento mostra "O novo
limite começa a valer amanhã.".

- **Por quê:** sem isso, aumentar o limite seria um jeito de escapar do alerta do
  dia.
- **Regra** (`src/domain/dailyLimit.ts`, testada): um valor maior que o limite
  **em vigor hoje** é aumento. Aumentar duas vezes no dia mantém o limite da
  manhã. Reduzir abaixo do de hoje vale na hora e apaga o aumento pendente.
  Reduzir e voltar a aumentar no mesmo dia não recupera o limite antigo.
- **Migração 006** (`drizzle/0005_daily_limit_raise.sql`): só `ALTER TABLE ADD` em
  `user_compulsions` (`previous_daily_limit_minutes` e `daily_limit_raised_on`).
- **Só no Perfil:** `changeDailyLimit`. O onboarding e "Adicionar compulsão" usam
  `setDailyLimit`, que vale na hora, porque ali não há limite anterior a proteger.
- **Por que no banco, e não só no estado do nativo:** o Início precisa mostrar o
  limite em vigor (no dia do aumento, ainda o antigo), e o nativo precisa virar
  para o novo à meia-noite com o app fechado. A configuração leva os dois:
  `dailyLimitMinutes` (o novo) e `limitToday` (dia e minutos, só no dia do
  aumento). As regras escolhem pelo dia, sem estado a mais.
- **Vetores:** três cenários novos (aumento depois de atingir, aumento antes de
  atingir, redução), nas duas versões das regras.
- **Mutação de controle:** ignorar o `limitToday` derruba testes no Jest e no
  JUnit.

### Tela de interrupção

Documentação oficial conferida em 08/11/2026 (voltar preditivo, início de
Activity em segundo plano, `AudioManager`).

- **`InterruptionScreen`:** a tela, em código, usada pelas duas formas. Fundo
  opaco, identidade "Quedo", frase de apoio (varia a cada tela do dia),
  motivação, botões da spec 5.2, texto em sp, rolagem para a fonte no máximo e
  leitor de tela começando no título. Cores em `res/values` e `values-night`,
  iguais aos tokens (um teste Jest confere).
- **`InterruptionPresenter`:** mostra, confere e tira.
  - **Só conta se apareceu (I-28):** o `interruption_shown` sai depois de conferir
    foco da janela e visibilidade, ou seja, não no pedido.
  - **20 s sem aparecer:** descarta.
  - **`InterruptionAttempts`** (Kotlin puro, JUnit): sobreposição escondida →
    tela própria uma vez → recuo de 1, 2, 5 e 15 min. Zera quando aparece ou
    quando o usuário sai dos apps monitorados.
- **Chamada:** com a sobreposição aberta, o modo do `AudioManager` é conferido a
  cada segundo (sem permissão). Em chamada, a tela sai sem resposta e nenhuma nova
  é pedida. Volta na verificação seguinte depois da chamada, se ainda fizer sentido.
- **Usuário saiu do app com a tela aberta** (gesto de início): sai sem resposta.
  **Com a tela do aparelho apagada, ela fica**, para não contar outra tela ao
  desbloquear.
- **Voltar:** a raiz da sobreposição consome a tecla e registra um
  `OnBackInvokedCallback`; a tela própria liga `enableOnBackInvokedCallback` só
  para si (o app segue com o voltar preditivo desligado, decisão de 02/11).
- **Uso:** o tempo com a tela na frente não conta (`suspend`/`resume`). Se o
  processo morrer com a tela aberta, o serviço volta a contar ao nascer.
- **Sem `FLAG_KEEP_SCREEN_ON`** (o protótipo tinha): a tela não deve impedir o
  aparelho de apagar.
- **Emergência:** por enquanto só abre o app e grava `emergency_requested`; a rota
  é do passo 6.
- **Sem a permissão de sobreposição:** não há tela (a notificação é do passo 5).
- **Regras:** nova função `exited` (tela saiu sem resposta: só a carência), com
  vetor nas duas versões.
- **Versão da configuração:** continua 1. Só precisa mudar depois da primeira
  publicação, porque antes não há aparelho com configuração antiga. (Correção do
  que está no passo 2.)

### Justificativa do `specialUse` (pedido do responsável)

Atualizada no manifesto e em `docs/rascunhos/play-console-justificativas.md`
(seções 2 e 3): menciona a tela de pausa e os apps marcados como de risco.

### Textos novos (`src/i18n/pt-BR/monitoring.json`)

Listados no PR para revisão.

### Testes

- Jest: 608. JUnit: 46 (`InterruptionAttempts`, novos vetores).
- Mutação de controle: sem a tentativa da tela própria, 3 testes JUnit falham.

### No aparelho (S22, 08/11, com o limite de teste de 1 minuto)

- Sobreposição sobre o YouTube, com `interruption_shown` só depois de conferida.
- Voltar (`KEYCODE_BACK`) não fecha, na sobreposição e na tela própria.
- "Ir para a tela inicial" leva ao lançador; reabrir o app gera nova tela, com
  outra frase.
- "Emergência" abre o app e não pausa.
- Com a tela aberta, o uso quase não anda: 0,6 s em 25 s.
- Importação: as telas e as respostas chegam a `interruption_events`.
- **Reserva (I-25), com o `labtarget` do protótipo** (`setHideOverlayWindows`),
  incluído só para o teste no banco de desenvolvimento e removido depois:
  sobreposição escondida às 14:12, descartada em 20 s **sem contar**; na
  verificação seguinte, tela própria, que contou, mostrou "Ignorar" (3ª tela) e,
  com "Continuar", devolveu ao app e iniciou a pausa, sem nova tela em 38 s.
- **AP3 de novo** no `adb`, com o `assembleDebug` seguido de `adb install -r`:
  mesmo procedimento.

### Testes do responsável no S22 (08/11)

- Aprovados: aparência e textos da tela, gesto de voltar na sobreposição, tema
  escuro e fonte no máximo (M18) e a mensagem "O novo limite começa a valer
  amanhã.".
- **M20 (chamada) não testado:** o S22 está sem chip. O código confere o modo do
  `AudioManager`, mas isso **não foi visto funcionando**. Pendente para o roteiro
  final (passo 8): uma ligação simulada no emulador (`adb emu gsm call`) cobre a
  chamada telefônica; WhatsApp ou Teams, instalados no S22, cobrem a chamada
  pela internet, cujo modo de áudio ao tocar ainda é uma incógnita.
- **M17 (voltar preditivo) conferido num build temporário** (08/11): só o
  `android:enableOnBackInvokedCallback` do `android/` gerado virou `true`, sem
  mudar o `app.config.ts`, e voltou a `false` depois. Gesto real de borda
  (`adb shell input swipe` a partir da borda, que o sistema trata como voltar):

  | Tela | Voltar preditivo | Caminho no `logcat` | Resultado |
  |---|---|---|---|
  | Sobreposição | Ligado | `onBackInvoked, callback=InterruptionRootView` | Não fecha, nas duas bordas |
  | Tela própria | Ligado | `onBackInvoked, callback=InterruptionRootView` | Não fecha, nas duas bordas |
  | Sobreposição | Desligado (como o app sai) | `OnBackInvokedCallback is not enabled` e o callback de compatibilidade do `ViewRootImpl` | Não fecha |

  O aviso da última linha confirma que a sobreposição, por não ser Activity, segue
  o valor do app. O app continua com o voltar preditivo desligado (decisão de
  02/11): ligar de vez é outra decisão, porque muda o voltar de todas as telas.

### Cuidado: copiar o banco para o aparelho

Com o `adb` travado (AP3), `adb exec-out ... cat app.db > app.db` grava um arquivo
de **0 byte** sem dar erro. Em 08/11 um script meu seguiu adiante e mandou copiar
esse arquivo de volta. O banco só escapou porque o `adb` também travou na cópia.
Antes de escrever no aparelho: conferir o tamanho do arquivo lido, abrir o banco e
guardar uma cópia.

## Fase 4 · Passo 5 · Notificações (08/11/2026)

Branch `fase4/notificacoes`.

### Como ficou

- **`NotificationPlan`** (Kotlin puro, JUnit): o que sai agora e quando acordar,
  com o estado em JSON. Um alarme só por vez, o do próximo lembrete ou, no máximo,
  o da meia-noite.
- **`NotificationCenter`:** envia, grava `notification_sent`, agenda. Roda no alarme,
  ao receber configuração, no boot, ao atualizar o app e quando o relógio ou o fuso
  mudam. Check-in, preventivas e recomeço **não dependem do serviço**.
- **`Notifier`:** três canais (Acompanhamento, baixa; Avisos, alta; Lembretes,
  padrão) e **versão pública neutra** em todas as notificações.
- **Check-in:** "Sem recaída" e "Tive uma recaída" gravam `check_in_answered` sem
  abrir o app. Removida à meia-noite se não respondida; sem repetição.
- **Preventivas:** a frase alterna entre uma genérica, uma por emoção declarada e
  uma com a motivação (o nativo troca o marcador `{motivation}`). Limite de 4, e 6
  no total, com vaga garantida para check-in e recomeço.
- **Recomeço:** `src/domain/restart.ts` calcula os dias pendentes a partir do banco,
  então desfazer a quebra cancela. Quebras vistas pelo nativo antes da importação
  (resposta na notificação, dia reprovado) ficam em `nativeRestartDays`, e o
  dia-base da streak da configuração diz se havia streak a perder. Com o aparelho
  bloqueado, espera o desbloqueio; a verificação do serviço (a cada 20 s) percebe.
  Sem serviço, sai às 9h.
- **Proteção pausada:** pronta, no máximo uma por dia por motivo, abrindo
  `/permission-status`. Quem chama é a vigilância, no passo 7.
- **"Emergência"** abre o app por `PendingIntent` direto (uma ação de notificação não
  pode abrir tela a partir de um receptor, Android 12). A rota própria é do passo 6.

### Alarmes: dois para o mesmo instante

A decisão era `setAndAllowWhileIdle`. No S22, `dumpsys alarm` mostrou que ele recebe
uma **janela proporcional à distância**: 1m52s para um horário a 3 min, e **1 hora**
para um horário a 6 horas, acima da tolerância de 15 min da spec. Fora o
`setAndAllowWhileIdle`, agendo também um `setWindow` de 10 min para o mesmo
instante: o primeiro que disparar faz o trabalho e reagenda os dois. O `setWindow`
cobre o uso normal e o `setAndAllowWhileIdle`, a economia profunda. Nenhum dos dois
pede permissão e nenhum é alarme exato.

### Vetores

`src/domain/vectors/notification-schedule.json` (16 cenários) roda só no JUnit: o
agendamento só existe no nativo, e não fiz uma versão em TypeScript. O cálculo que é
do JS (faixas e dias de recomeço) tem testes próprios no Jest.

### Testes

- Jest: 620. JUnit: 50.
- Mutações de controle, cada uma derruba testes: sem o máximo de preventivas; sem
  descartar a preventiva atrasada; check-in ignorando a resposta no app; ignorando
  os dias marcados; recomeço sem a regra de "registrada hoje para ontem".

### No aparelho (S22, 08/11)

- Pelas ferramentas de teste (`debugFireNotification`, adiantada do passo 8): limite,
  check-in, preventiva, recomeço e proteção pausada, com título, texto, botões e
  versão pública conferidos em `dumpsys notification`.
- **Entrega real:** check-in marcado para 15:35 pelo Perfil, app em segundo plano:
  saiu às 15:35:10.
- **Resposta na notificação:** "Sem recaída" na bandeja gravou o evento sem abrir o
  app e tirou a notificação. Ao abrir, entrou no banco com `source = notification`.
  Desfeito e horário devolvido a 21:30 pelo próprio app.
- Dois alarmes confirmados em `dumpsys alarm` (janelas de 1 h e de 10 min).

### Ainda sem teste no aparelho

M14 (agendamentos depois de reiniciar), M10 ("Tive uma recaída" pela notificação),
M12 (tela bloqueada vista a olho), remoção à meia-noite, recomeço esperando o
desbloqueio e o atraso real em economia profunda. Ficam para o roteiro do passo 8.
Para o M20, o WhatsApp aparece desconectado no S22: sobram o Teams e o emulador.

### Revisão do responsável no PR #26 (08/11/2026)

Aprovados: os dois alarmes (`setAndAllowWhileIdle` e `setWindow` de 10 min, só o
primeiro a disparar envia), os vetores do agendamento só no JUnit e todos os textos
listados no PR.

---

## Fase 4 · Passo 6 · Emergência (08/11/2026)

Branch `fase4/emergencia`. Spec 03, seção 5.5; doc 01, seção 6.7.

### Como ficou

- **Rota `/emergency`** (`app/emergency.tsx`, `src/features/emergency/`), aberta pelo
  botão no Início, pela tela de interrupção e pela ação "Emergência" das notificações.
  A origem vem no endereço (`?source=`) e só valores conhecidos passam
  (`parseEmergencySource`); o resto conta como Início.
- **Etapas:** motivação, 1 min de respiração, 5 min de cronômetro com as três sugestões
  do doc 01 e "A vontade passou?". Sem biblioteca nova: a animação usa o `Animated` do
  React Native, e com "remover animações" o círculo fica parado e só o texto muda.
- **Tempo pelo relógio** (`src/domain/emergency.ts`), não por contagem de tiques: com o
  app em segundo plano ou a tela apagada o JS para, e o tempo continua certo na volta.
- **Links na configuração:** `emergencyFromNotification` e `emergencyFromInterruption`,
  montados pelo JS; o nativo só os abre. A validação em Kotlin exige os dois.
- **Tela única** (`dangerouslySingular`): pedir a emergência com ela já aberta volta ao
  fluxo em curso, sem abrir outra sessão.

### Sessões (`emergency_sessions`)

- Abre ao entrar na tela. "Sim" grava `passed`; "Ainda não", `not_passed`.
- "Sair" e o Voltar do Android gravam `abandoned`.
- **Ir para outro app não abandona:** uma das sugestões é falar com alguém.
- Processo morto no meio: a sessão fica aberta e vira `abandoned` na próxima abertura do
  app (`abandonOpen`, em `initializeDatabase`), quando nenhuma tela tem sessão em curso.
- O evento nativo `emergency_requested` só existe a partir da tela de interrupção. Pela
  notificação, o `PendingIntent` abre o app direto (Android 12), sem passar por código
  nosso; a origem fica na sessão, então nada se perde.

### Interpretações da spec (a confirmar na revisão)

- **"Pular" em todas as etapas:** o doc 01 diz que pular leva direto à pergunta final,
  então vale também na motivação. A própria pergunta é o destino e não tem "Pular"; lá
  só há "Sair", que registra abandono.
- **Fechamento depois da resposta:** a spec para na pergunta. Acrescentei uma frase curta
  e "Voltar ao início", para a resposta não terminar em uma tela sem saída.
- **Aberta a frio:** sem tela atrás, "Sair" e o Voltar levam ao Início, em vez de fechar
  o app.

### Revisão do responsável no PR #27 (08/11/2026)

Aprovados: "Pular" na motivação leva à pergunta final; o fechamento com "Voltar ao
início" fica. Dois ajustes, feitos no começo do passo 7:

- **`expo-keep-awake` (aprovado, 58.0.3):** a respiração e o cronômetro duram 6 minutos,
  e o desligamento automático da tela poderia apagá-la no meio. Biblioteca oficial do
  Expo, que já vinha como dependência do `expo`; agora declarada no `package.json`.
  Ativo só nessas duas etapas.
- **Texto depois de "Ainda não":** acrescentada a frase sobre conversar com alguém de
  confiança ou com um profissional.

### Testes

- Jest: 669. JUnit: 50. `check:manifest` sem alteração.
- Mutações de controle, cada uma derruba testes: `finish` sobrescrevendo sessão
  encerrada; `start` sem encerrar a aberta; abertura sem abandonar órfãs; sair sem
  registrar abandono; resposta sem gravar; "Pular" para a etapa errada; ignorar "remover
  animações"; sem tela única; origem sem validação; "Sair" e Voltar a frio sem ir ao
  Início; durações erradas; Início sem o botão.

### No aparelho (S22, 08/11)

- Pelo Início: motivação, respiração alternando "Inspire" e "Solte o ar" com o círculo
  animado (capturas), passagem automática ao cronômetro depois de 1 min, "Pular",
  "Sim", fechamento e volta ao Início. Sessão `home` / `passed` no banco.
- **Notificação real:** preventiva disparada pela ferramenta, ação "Emergência"
  expandida na bandeja: abriu a rota, com sessão `notification`.
- **Interrupção real:** limite de teste de 1 minuto, tela sobre o YouTube, "Emergência":
  abriu a rota, com sessão `interruption`. Limites reais devolvidos pela ferramenta.
- Link com o fluxo já aberto: continuou no fluxo, sem segunda sessão.
- Voltar do Android e "Sair": `abandoned`.
- Processo encerrado com a sessão aberta: `abandoned` na abertura seguinte.
- **A frio pelo link:** o dev client mostra o próprio launcher e, ao escolher o servidor,
  entrega o link pendente; a rota abriu, e o Voltar levou ao Início.
- Ficaram 6 sessões de teste no banco do S22, gravadas pelo próprio app.

### Ainda sem teste no aparelho (roteiro do passo 8)

- **Remover animações** (M9): coberto no Jest; no aparelho depende de mudar um ajuste do
  sistema.
- **Fonte no máximo** (M18) na emergência. O tema escuro foi visto nas capturas.
- **A frio em prévia ou produção:** no development build o launcher fica no meio.
- "Ainda não" e "Pular" na motivação só foram exercitados no Jest.

### Cuidado para o Maestro (passo 8)

Durante a respiração o `uiautomator dump` falha com "could not get idle state", porque
a tela nunca fica parada. No fluxo Maestro, usar "Pular" logo no início da etapa ou
conferir se ele sofre do mesmo problema.

---

## Fase 4 · Passo 7 · Permissões reais, vigilância e estado (08/11/2026)

Branch `fase4/permissoes`. Spec 03, seção 5.7; doc 01, seções 6.9 e 6.10. O começo da
branch traz os dois ajustes da revisão do PR #27.

### Como ficou

- **Um ponto só:** `getMonitoring()` agora é o nativo no Android
  (`AndroidMonitoringModule`) e o falso no Jest e no iOS. Saiu o `getMonitoringSync`.
- **Interface:** saíram `startUsageLimit`, `stopUsageLimit` e `getUsageLimitStatus`, sem
  uso desde que as regras vão pela configuração. Entraram `startMonitoring`,
  `stopMonitoring`, `getServiceStatus` e `checkProtection`.
- **Notificações:** janela do sistema pelo `PermissionsAndroid` do React Native, sem
  biblioteca nova. Se o usuário recusou de vez, ou desligou nos Ajustes, abre os Ajustes.
- **Liga e desliga:** a cada rodada da sincronização. Liga com onboarding concluído,
  regra de uso e acesso ao uso, e só com o app na tela (exigência do Android para serviço
  em primeiro plano). Desliga quando nenhuma regra precisa dele.
- **Regras puras:** `src/domain/protection.ts` (o que faz falta e a situação do serviço)
  e `ProtectionRules` em Kotlin (o que a vigilância faz), com JUnit.
- **Início:** minutos reais, e aviso "Proteção pausada" dizendo o que parou.
- **`/permission-status`:** serviço ativo, última verificação e o que fazer em cada caso,
  com "Religar o acompanhamento".

### Vigilância (`ProtectionWatch`)

Roda a cada verificação do serviço (20 s), a cada sincronização do app, no boot e nos
alarmes. Os alarmes são o que percebe o serviço parado quando o app está fechado.

- **Perda** é passar de concedida a negada. A primeira conferência só aprende o estado.
- Cada perda grava `permission_lost`.
- **"Proteção pausada":** acesso ao uso perdido, sobreposição perdida (se alguma regra usa
  a tela) e serviço parado. Notificações perdidas não têm como avisar por notificação:
  ficam o evento e o aviso no Início.
- **Serviço parado:** sem rodar, com o acesso ao uso dado, e 5 min sem verificação nem
  pedido para ligar. O limite de uma por dia por motivo já estava em `NotificationCenter`.
- **Sem o acesso ao uso, o serviço se encerra:** não há o que medir, e a notificação
  "Proteção ativa" estaria errada. Continua marcado como ligado, e o app religa ao ganhar
  a permissão.

### Interpretação da spec (a confirmar na revisão)

O aviso do Início aparece também para permissão que nunca foi concedida, não só para a
perdida: o doc 01 (6.1) fala em "alguma permissão desligada". Quem disse "Agora não" no
onboarding vê o aviso enquanto a permissão fizer falta. O que não faz falta não entra: sem
regra de uso, o acesso ao uso não é cobrado; sem tela prevista, a sobreposição também não.

### Testes

- Jest: 722. JUnit: 63. `lint`, `typecheck`, `format:check` e `check:manifest` passando.
- Mutações de controle: 19 no JS e 6 no Kotlin, todas derrubam testes.

### No aparelho (S22, 08/11)

- Depois de encerrar o app à força, ao abrir, a sincronização religou o serviço
  (`dumpsys activity services`).
- Início com os minutos reais ("12 min de 45 hoje") e sem o aviso, com tudo permitido.
- `/permission-status`: "Ativo." e a última verificação.
- A vigilância gravou o estado inicial, sem nenhum `permission_lost`.

### Ainda sem teste no aparelho

Dependem de mudar permissões nos Ajustes, que é ação do responsável: M15 (revogar o
acesso ao uso), M1 (conceder pelo onboarding real) e a janela do sistema das
notificações. Ficam para os testes do responsável ou para o roteiro do passo 8. O serviço
parado com o app fechado e a tela acesa em prévia ou produção também ficam para o roteiro.

### Para o passo 8

Os fluxos Maestro agora rodam contra a lista real de apps do aparelho, e não foram
executados neste passo porque apagam os dados do app de desenvolvimento.

### Revisão do PR #28: dois avisos no Início (decisão do responsável)

M15 confirmado pelo responsável no S22. Decidido sobre o aviso do Início:

- Permissão perdida ou serviço parado: "Proteção pausada", sem como adiar.
- Permissão nunca concedida: "Ative o acompanhamento", mesmo texto, "Ver o que fazer" e
  "Agora não", que esconde o aviso por 7 dias (7 × 24 h, contadas do toque).

Como separei os casos, e por quê:

- `settings` ganhou três colunas `*_granted_once` e `protection_notice_dismissed_at`
  (migração 0006). `useProtection` registra o que está concedido a cada leitura, só quando
  há novidade, porque toda gravação dispara uma sincronização.
- Não usei os eventos `permission_lost`: o evento gerado no fim de uma rodada só seria
  importado na seguinte, e adiantar a vigilância na rodada acusaria serviço parado antes
  de ele religar. Também não mexi no nativo, então não precisa de build novo.
- Limite conhecido: quem concede e revoga antes de qualquer leitura de `useProtection`
  (ainda no onboarding) cai em "Ative o acompanhamento". O texto continua correto.
- Uma perdida junto de uma nunca concedida: "Proteção pausada", com as duas linhas.
- Durante o adiamento, a tela de estado continua mostrando tudo o que falta.
- Relógio voltado para antes do adiamento: o aviso aparece.

Verificado: Jest 747, 21 mutações derrubam testes (2 sobreviveram na primeira rodada e
viraram teste). No S22, a migração rodou sobre os dados reais, as três permissões ficaram
registradas e o Início abriu sem aviso. O aviso novo e o "Agora não" só foram vistos em
teste automatizado: o S22 está com tudo permitido e já registrado.

## Fase 4 · Passo 8 · Ferramentas, Maestro e roteiro (08/11/2026)

### Roteiro final aprovado pelo responsável

Blocos agrupados pela preparação. Tela bloqueada: testar primeiro como está e, se o texto
vazar, trazer as opções. O responsável autorizou apagar os dados do app de desenvolvimento.

- **Bloco 0 (cabo):** ferramentas da 5.10, Maestro, "Apagar meus dados" com o nativo.
- **Bloco 1 (app zerado):** "Ative o acompanhamento" e "Agora não"; M1 e a janela do
  sistema das notificações.
- **Bloco 2 (limite de 1 minuto):** M2, M3, M9 ("Pular", "Ainda não", "Pular" na
  motivação), M4, **M8 completo depois do M4** (com o dia de vídeos curtos reprovado, o X
  passa a seguir as regras do conteúdo adulto, se declarado), M5, M6, M7, M8, **limite
  maior salvo depois de estourar** (a tela continua hoje com o limite antigo) e M19.
- **Bloco 3 (ajustes de aparência):** M18 na emergência e animações removidas.
- **Bloco 4 (tela bloqueada):** M12, M13 e **recaída registrada hoje para ontem sem
  notificação de recomeço**.
- **Bloco 5 (permissão e serviço):** M15 de novo e serviço parado com o app fechado.
- **Bloco 6 (chamada):** M20 no emulador e pelo Teams.
- **Bloco 7 (dois dias):** M11, remoção à meia-noite, atraso em economia profunda,
  bateria, M10, M14 com agendamentos, recomeço esperando o desbloqueio.
- **Bloco 8 (prévia e produção):** ferramentas ausentes, tela acesa, abertura a frio e
  **`check:manifest` pela lista estrita nos builds de prévia e de produção**.
- **Já feitos, sem repetir:** M16 (07/11), M17 (08/11), AP4 (07/11).

### Ferramentas de teste (spec 03, 5.10)

A tela continua em Perfil → "Monitoramento (base)". O limite de 1 minuto já valia para os
apps de risco. Entraram:

- **"Zerar o estado de hoje":** importa a fila, esquece telas, pausas e reprovações no
  nativo, apaga `day_states` e `interruption_events` do dia e reenvia a configuração.
  Não mexe em notificações nem em check-ins. Decidi zerar também o uso visto pelas regras,
  com um desconto (`UsageBaseline`): o uso vem do histórico do sistema e não dá para
  apagar, e sem isso o M2 e o M5 não medem nada num dia em que os apps já foram usados.
- **"Mostrar a tela de interrupção":** tem como alvo o próprio app, porque a tela fecha
  sozinha quando o app da frente não é o alvo. Conta como tela de verdade.
- **"Parar só o serviço (sem desligar)":** para o "serviço parado com o app fechado".
- A fila de eventos aparece contada por tipo.

### Decisão do responsável: lista de apps recolhida (08/11/2026)

Os fluxos Maestro revelaram que, com a lista real, a etapa de configuração mostrava 207
etiquetas: os apps já marcados e as perguntas ficavam escondidos, e a ordem errava nos
acentos. Vale para o onboarding e para o Perfil:

- Sugeridos instalados no topo, já marcados. Os demais ficam atrás de "Ver outros apps".
- App não sugerido e marcado continua à vista com a lista recolhida.
- Na lista expandida: campo "Buscar app" (ignora acentos e maiúsculas) e ordem alfabética
  do pt-BR (`Intl.Collator`, em `createTextComparer`).
- Sem nenhum sugerido instalado: uma frase curta e o botão, nunca uma área vazia.

Decidi por conta própria, para o responsável revisar no PR: botão "Recolher a lista" e
frase "Nenhum app encontrado." quando a busca não acha nada.

**Armadilha:** o `ChipGroup` devolve só o que está nas opções recebidas. Com a busca, as
opções são parciais e o resto da seleção se perderia; `mergeAppSelection` junta as duas.

Testes em `__tests__/appChooser.test.tsx`, com 202 apps falsos e nomes acentuados. Um app
marcado na lista expandida não muda de lugar; só sobe ao recolher.

### Decisão do responsável: limite de tempo e vigilância (08/11/2026)

Em 08/11 o `adb` travou (AP3) e o build ficou parado cerca de 20 minutos sem erro.

- `npm run android:install` agora é `scripts/android-install.js`: compila com
  `assembleDebug`, confere o `adb` (15 s), instala (3 min) e, se falhar ou estourar o tempo,
  reinicia o `adb` e tenta mais uma vez. Na segunda falha, termina com erro.
- Toda tarefa longa em segundo plano é lançada com um vigia que acusa saída parada, e o
  responsável é avisado sem precisar perguntar.

### Bloco 0: resultado no S22 (08 e 09/11/2026)

- **Fluxos Maestro:** (b) a (f) passaram na rodada completa; (a) e (d) passaram na repetição,
  depois de ajustar só o texto esperado de (a) à ordem alfabética.
- **"Apagar meus dados" com o nativo (fluxo d):** regras do dia vazias, fila de eventos
  inexistente, serviço parado, nenhuma notificação do app e, ao reabrir, configuração sem
  compulsões, regras nem motivação.
- **Reinício do `adb` em uso real:** em 08/11, às 23:24, o `adb` estava travado, a primeira
  tentativa falhou e o script reiniciou e instalou na segunda.
- **`clearState` do Maestro só tira a permissão de notificações.** Acesso ao uso e
  sobreposição continuam concedidos. Para ter o app sem permissões (Bloco 1), é preciso
  desinstalar e instalar de novo.
- Neste ambiente o Windows não procura executáveis na pasta atual: o script chama o
  `gradlew.bat` pelo caminho completo.

### Cuidado para testes com `fireEvent`

`fireEvent.press` fora de `act` no fim de um teste fez todos os testes seguintes do mesmo
arquivo não encontrarem a tela. O teste de notificações passava porque era o último.

## Fase 5 · Leitura da spec 04 (22/11/2026)

Spec: `docs/specs/spec-04-progresso-estatisticas-conteudo.md`. Documentos de partida (PR
#34): spec 04 v0.1, doc 01 v0.11 e doc 02 v0.9. A spec foi conferida contra o código da
`main` depois do PR #34 (banco, domínio, configuração do nativo, `NotificationPlan`,
importação de eventos, rotas e Início).

Dez pontos levantados na leitura da v0.1. O responsável aceitou as dez propostas e as
incorporou na **spec 04 v0.2** (neste PR):

| # | Ponto | Decisão | Onde na spec |
|---|---|---|---|
| 1 | Quebras vistas pelo nativo | O nativo só conhece a base da streak pelo `streakBaseDayKey` da configuração; o dia reprovado na tela de interrupção e "Tive uma recaída" na notificação só agendam o recomeço (`nativeRestartDays`). Com a base antiga, a notificação de marco sairia errada. **A base é a mais recente entre a do JS e a última quebra que o nativo viu**, nos vetores compartilhados | 4.3; P7b |
| 2 | Avisos dos apps de risco | Só as telas de interrupção ficam no banco (`interruption_events`); os avisos por notificação (`limit_reached`) eram descartados na importação. **Nova tabela `monitoring_alerts`**; "respeitado ou ignorado" só para as telas. O histórico dos avisos começa na Fase 5 | 5.8; 5.9 |
| 3 | Ponto de partida de quem já usa o app | Os 7 dias antes do início já saíram do que o Android guarda, e o histórico próprio só começa agora. **Quem começou antes da Fase 5: média dos 7 primeiros dias completos depois de instalar a Fase 5** (`first_week`). O tempo recuperado soma só os dias com histórico | 5.7 |
| 4 | Tela de interrupção nos dias anteriores | Com a sobreposição aberta, o Android continua contando o app de baixo. **Descontar pelos `shown_at` e `responded_at` de `interruption_events`.** O P10 compara com o "Tempo de uso" do Android num dia sem telas | 4.4; P10 |
| 5 | Marco de 1 dia | O dia da quebra é 0 e o seguinte é 1 (`getStreakBase`), então todo recomeço alcança o 1 dia. **Celebração "de novo" só a partir do marco de 3 dias**; o de 1 dia só na primeira vez. **Recaída registrada hoje para ontem conta como dia de recomeço:** sem notificação de marco e sem celebração do 1 dia | 5.3; 5.5; P9 |
| 6 | Marco no dia da quebra | O alcance fica gravado e o marco desbloqueado; se ainda não foi celebrado, **é marcado como celebrado sem mostrar a tela** | 5.3 |
| 7 | Recomeço e marco no mesmo dia | **A regra vale para o aparelho inteiro:** no dia de recomeço, nenhuma notificação de marco de nenhuma compulsão. Fecha com o limite de 6 (check-in, recomeço e 4 preventivas) | 5.5 |
| 8 | "Dias dentro do limite" | O banco só guarda os dias reprovados, e um dia pode passar do limite sem ser reprovado. **Dias aprovados (já terminados e não reprovados) e dias reprovados, desde o início** | 5.8 |
| 9 | Toque no card do Início | Os cards têm botões próprios (check-in, recaída, permissões). **Só a área da streak e do próximo marco abre o Progresso**, com rótulo para o leitor de tela | 5.4 |
| 10 | Vídeos de teste e ferramenta de streak | **`ffmpeg` autorizado no computador** (fora do app e do repositório). **"Simular uma streak"** guarda os valores originais e tem "Desfazer a simulação", que apaga também os alcances criados nela | 5.1; 5.12 |

**Também na v0.2, sem dúvida na leitura:** migração `0007` (já existem as `0000` a `0006`);
`expo-video` sem reprodução em segundo plano nem imagem sobre imagem (5.6); "Apagar meus
dados" com as tabelas novas, menos o catálogo, e com o histórico do nativo e a última quebra
vista (5.13). Hoje `deleteAllData` (`src/data/repositories.ts`) e o `reset` do nativo
(`MonitoringModule.kt`) listam o que apagam um a um, então as duas listas precisam crescer.

**Interpretação a confirmar na revisão:** em `monitoring_alerts`, `app_package` fica **nulo**
no aviso de limite da moderação, porque o limite é somado entre os apps
(`MomentRules.Action.LimitReached` com `target` nulo). No aviso de app de risco ele vem
preenchido.

**Conferido e já de acordo com a spec:** tipos de compulsão usados como chave do catálogo
(`pornography` e `short_videos`, `src/domain/compulsion.ts`); "dia seguinte à quebra = dia
1"; vagas do limite de 6 (`NotificationPlan`: check-in e recomeço antes, preventivas até 4);
canal "Lembretes" (`reminders`); origem e resultado da emergência (`emergency_sessions`);
lista fixa de marcos só em `src/domain/streak.ts` (`MILESTONE_DAYS`, usada por
`getNextMilestone`).

**Próximo:** passo 1 (catálogo) na branch `fase5/catalogo`, depois do merge deste PR.

## Fase 5 · Passo 1 · Catálogo (22/11/2026)

Spec 04 v0.2, seções 4.1, 4.2, 5.1 e 6 (passo 1). Branch `fase5/catalogo`. Sem biblioteca
nova: o download usa o `fetch` do React Native com `AbortController`, e a cópia embutida é
um `import` de JSON que o Metro já empacota (`resolveJsonModule` vem do
`expo/tsconfig.base`). Nenhuma API do sistema nova, por isso não houve documentação oficial
a consultar neste passo; o R2 e o `expo-video` ficam para os passos 2 e 4.

### Como ficou

| Peça | Onde |
|---|---|
| Formato, validação, escolha da versão, intervalo das consultas e endereços | `src/domain/catalog.ts` (puro) |
| Conteúdo de teste (fonte da verdade) | `content/catalog.pt-BR.json` |
| Cópia embutida | `src/features/content/embedded.ts` |
| Catálogo em uso e atualização remota | `src/features/content/catalogService.ts` |
| Atualização ao abrir e ao voltar do segundo plano | `useCatalogRefresh`, em `src/features/content/useCatalog.ts`, montado no `app/_layout.tsx` |
| Cache no banco | tabela `content_catalog`, migração `drizzle/0007_fase5_content_catalog.sql`; repositório `contentCatalog` (`get`, `save`, `touch`) |
| Endereço do conteúdo por variante | `variant.contentBaseUrl` (`src/config/variant.ts`), vindo de `extra.contentBaseUrl` no `app.config.ts` |
| Servidor falso | `scripts/content-serve.js` (`npm run content:serve`) |
| Ferramenta de teste | seção "Conteúdo" na tela "Monitoramento (base)": fonte e versão em uso, última consulta e "Atualizar o catálogo agora" |

### Regras da validação

- `formatVersion` maior que o suportado (1): o catálogo é ignorado (`unsupported_format`),
  mesmo que o resto pareça válido.
- Obrigatórios: `contentVersion` inteiro a partir de 1, `updatedAt` como dia válido, ao menos
  uma compulsão conhecida, e em cada marco dia, título, resumo, texto, referências (a lista
  pode ser vazia) e `free`. Dias inteiros de 1 a 3650, **únicos e crescentes**.
- Referências **só com https** e um domínio com ponto (recusa `http:`, `javascript:` e
  semelhantes, porque abrem no navegador).
- Vídeo opcional; o identificador é só de letras minúsculas e números (4 a 32), para não haver
  tema no nome nem como sair da pasta `videos/`.
- Campos e compulsões desconhecidos são ignorados: um app antigo aceita um catálogo do mesmo
  formato com campos ou compulsões a mais.
- Arquivo acima de 2 milhões de caracteres é recusado sem ler o JSON.
- O guardado no banco é validado de novo a cada leitura (uma vez por versão): se estiver
  corrompido, o app volta ao embutido e a próxima consulta válida o substitui.

### Interpretações (a confirmar na revisão)

1. **`fetched_at` é a hora da última consulta que trouxe um catálogo válido**, mesmo que não
   fosse mais novo. É ela que espaça as consultas em 24 horas entre aberturas do app, sem
   coluna nova. Por isso, na primeira consulta válida o remoto é guardado mesmo quando tem a
   mesma versão do embutido. O catálogo em uso é sempre o **mais novo entre o embutido e o
   guardado**; empate fica com o embutido. Um remoto mais velho que o guardado (servidor que
   voltou atrás) só atualiza a hora.
2. **"Sem novas tentativas em sequência":** depois de uma falha (sem rede, erro do servidor,
   catálogo inválido ou de formato maior), o app espera **1 hora** antes de tentar de novo no
   mesmo processo, mesmo voltando do segundo plano. A falha não fica no banco: na próxima
   abertura do app, tenta de novo. Espera de 15 s pela resposta.
3. **A `0007` só cria a `content_catalog`.** As outras tabelas da seção 5.9
   (`milestone_reaches`, `app_usage_hourly`, `monitoring_alerts` e os campos novos de
   `user_compulsions`) entram nos passos que as usam, como migrações `0008` em diante, como
   aconteceu na Fase 4 (a `0004` e depois a `0005` e a `0006`). **Decisão do responsável
   (22/11/2026): uma migração por passo.** A spec diz "a 0007"; o planejamento ajusta a
   seção 5.9 no fechamento da fase.
4. **Endereço por enquanto vem de `CONTENT_BASE_URL`** (vazio = só o embutido). O app aceita
   https em qualquer variante e `http://localhost` ou `127.0.0.1` só no desenvolvimento, para
   o servidor falso; um endereço fora disso derruba o app na abertura, para o erro não passar
   em silêncio. O endereço do `r2.dev` e a verificação que impede o `r2.dev` na produção são
   do passo 2.
5. **Gravar o catálogo avisa que os dados mudaram** (`contentCatalog.save` e `touch`, em
   `src/data/changes.ts`), e o app reenvia a configuração ao nativo. No passo 5 a
   configuração passa a levar os dias dos marcos, então é o comportamento certo; até lá é
   uma rodada a mais, uma vez por dia.
6. **A ferramenta de teste do catálogo (5.12) entrou já neste passo**, porque é ela que permite
   conferir a troca de versão no aparelho. "Versão remota" aparece como "guardado da última
   consulta", que é o que veio do servidor.
7. **"Apagar meus dados" mantém o catálogo** (conteúdo público, spec 04, 5.9), com teste.

### Conteúdo de teste (`content/catalog.pt-BR.json`)

Versão 1, gerado uma vez por um script descartável e formatado pelo Prettier. As duas
compulsões com os marcos de 1, 3, 7, 14, 30, 60, 90, 180 e 365 dias; títulos "Marco de teste
A" (abstinência) e "Marco de teste B" (moderação), para distinguir no aparelho sem citar o
tema; uma referência de exemplo em `https://example.com/referencia`; `free` até 7 dias; um
vídeo por marco até 30 dias (10 vídeos, identificadores aleatórios de 10 caracteres,
`durationSeconds: 12`), com `aiGenerated: true` só no de 3 dias da moderação. **Os vídeos
ainda não existem**: serão gerados com o `ffmpeg` no passo 2, com 12 s, para bater com o
catálogo. Um teste (`embedded.test.ts`) confere tudo isso, além de o embutido ser válido.

### Testes

- Jest: 874 testes (784 na `main` ao fim da Fase 4). Novos: `src/domain/catalog.test.ts` (47:
  validação, escolha, cache, intervalo e endereços), `src/features/content/embedded.test.ts`
  (6), `src/features/content/catalogService.test.ts` (19, com o banco de teste e um servidor
  falso: versão nova, mesma versão, mais velha, inválida, formato maior, JSON quebrado, erro
  do servidor, sem rede, limite de tempo, uma consulta por vez, espera de 24 horas entre
  aberturas, espera de 1 hora depois de falha, consulta forçada, guardado corrompido), mais
  repositório, migração (`content_catalog` criada), variante (`resolveContentBaseUrl`), a regra
  de nomes de `changes.ts` e a ferramenta na tela de conferência.
- **Mutação de controle:** cinco mudanças em `src/domain/catalog.ts` derrubam testes (guardar
  com a mesma versão, preferir o guardado no empate, tirar a espera depois de falha, aceitar
  dia repetido, aceitar formato maior). O arquivo foi restaurado e conferido.
- `lint` e `typecheck` ok.

### No aparelho (S22, 22/11, servidor falso e Metro com `CONTENT_BASE_URL`)

- **Migração sobre o banco existente: ok.** Lido do aparelho (cópia para o computador, só
  leitura): 8 migrações aplicadas; compulsões, recaídas, check-ins e interrupções preservados.
- **Consulta automática na abertura: ok.** O servidor registrou `GET /catalog.pt-BR.json 200`
  na primeira abertura; no banco, o catálogo v1 guardado às 18:50:52.
- **Troca de versão (P3, adiantado): ok.** Servidor com um catálogo v2 (um título mudado);
  "Atualizar o catálogo agora" mostrou "Catálogo atualizado." e "guardado da última consulta,
  versão 2" (Maestro).
- **Catálogo inválido (P4, adiantado): ok.** Servidor com dias repetidos e versão 3: o servidor
  entregou (200), o app mostrou "A consulta falhou" e continuou na versão 2.
- **Sem servidor: ok.** Mesma mensagem, continuou na versão 2.
- **Reabertura: ok pelo banco e pelo servidor.** Depois de fechar o app à força e reabrir, o
  servidor não recebeu pedido (dentro das 24 horas), e o banco continuava com a versão 2 de
  18:54:06 e o título novo. A tela depois da reabertura não foi vista: o Maestro não instalou
  o app auxiliar três vezes seguidas (AP4, abaixo).

### Problemas

- **AP4 voltou, três vezes seguidas** (22/11, às 18:55): `INSTALL_FAILED_VERIFICATION_FAILURE`
  ao instalar o `dev.mobile.maestro`. O `logcat` mostra o Play Protect terminando a verificação
  com `ALLOW` depois de a sessão já ter falhado, como em 07/11. Antes, na mesma tarde, o
  Maestro instalou normalmente. Fica para observar: se repetir, testar se esperar alguns
  minutos resolve.
- Rolagem do Maestro na tela de conferência: com o padrão (20 s, velocidade 40), ele para no
  meio. Os fluxos que forem até a seção "Conteúdo" precisam de `timeout: 90000` e
  `speed: 80` no `scrollUntilVisible` (para o passo 8).

### Comandos úteis

- Servidor falso: `npm run content:serve` (serve `content/` na porta 8090) ou
  `npm run content:serve -- <pasta> <porta>`; no aparelho, `adb reverse tcp:8090 tcp:8090`, e o
  Metro iniciado com `CONTENT_BASE_URL=http://localhost:8090`.
- Ler o banco copiado do aparelho no computador: o `sql.js` do projeto, em Node
  (`new SQL.Database(fs.readFileSync('app.db'))`), sem gravar nada.

## Fase 5 · Passo 2 · Hospedagem no Cloudflare R2 (22/11/2026)

Branch `fase5/hospedagem`. Conta, bucket (`quedo-conteudo`) e endereço `r2.dev` criados pelo
responsável em 22/11/2026, assim como o token e a credencial. Primeira publicação feita no
mesmo dia (seção "Primeira publicação", abaixo).

### Documentação oficial conferida (22/11/2026)

Páginas de developers.cloudflare.com: R2 pricing, get-started, buckets/public-buckets,
buckets/create-buckets, objects/upload-objects, api/tokens, local-development, Wrangler
(commands/r2 e commands/general) e billing. A página de perguntas frequentes do R2
(`r2/reference/faq/`) respondeu 404.

- **Plano gratuito, por mês:** 10 GB armazenados, 1 milhão de operações de classe A (gravar,
  listar) e 10 milhões de classe B (ler); **tráfego de saída sem cobrança**. Acima disso:
  US$ 0,015 por GB por mês, US$ 4,50 por milhão (A) e US$ 0,36 por milhão (B). O uso acima do
  gratuito é cobrado por mês; as páginas lidas **não citam teto de gasto para o R2**.
- **Cartão: não confirmado.** O R2 é ativado por uma "assinatura" ("Complete the checkout flow
  to add an R2 subscription"), e a página de tokens diz que é preciso "comprar" o R2 antes. A
  de cobrança diz para adicionar um meio de pagamento ao perfil, mas nenhuma página lida diz
  com todas as letras que o cartão é exigido para ficar no gratuito. Há "alertas de orçamento"
  por e-mail na cobrança, mas a página lida não diz se cobrem o R2.
- **Nome do bucket:** letras minúsculas, números e hífen; de 3 a 63 caracteres; sem hífen no
  começo ou no fim. A dica de localização só vale na criação; jurisdições (UE, FedRAMP)
  exigem endereços próprios e não são necessárias aqui.
- **`r2.dev`:** ligado em Settings > "Public Development URL" > Enable (digitar `allow`). Tem
  limite de taxa, é "para tráfego que não é de produção" e não tem cache nem regras de
  segurança. O formato exato do endereço não aparece na página.
- **Domínio próprio (antes da Fase 8):** o domínio precisa estar como zona na mesma conta;
  dá acesso ao cache da Cloudflare (por padrão só alguns tipos de arquivo; cache de tudo exige
  uma regra).
- **Envio:** pelo painel (Upload, arrastar os arquivos) ou pelo Wrangler,
  `wrangler r2 object put <bucket>/<chave> --file <arquivo> --content-type <tipo>
  --cache-control <valor>` (um arquivo por vez, até 315 MB; sem `--local`, grava no bucket
  real). `Content-Type` e `Cache-Control` ficam gravados por objeto.
- **Autenticação do Wrangler:** `wrangler login` (OAuth pelo navegador, com todas as permissões
  por padrão; `--scopes` limita). A credencial fica em texto num arquivo da configuração do
  Wrangler na pasta do usuário, ou cifrada no Gerenciador de Credenciais do Windows com
  `--use-keyring`; `wrangler logout` invalida e apaga. Os tokens do R2 com permissão só de
  objetos de um bucket valem só pela API compatível com S3, não pela API que o Wrangler usa.

### Escolhas do responsável (22/11/2026)

- **Publicação por script com o Wrangler**, sem o `wrangler login`, que dá acesso amplo à
  conta. No lugar dele, um **token de API só com a permissão do R2** ("Workers R2 Storage",
  Edit), criado no painel pelo responsável e guardado **fora do repositório**, no Gerenciador
  de Credenciais do Windows. O token nunca é colado no chat.
- Endereço público (não é segredo): `https://pub-5b56e05161b54d61b106e425fbeeb0df.r2.dev`.

### Documentação conferida para o token (22/11/2026)

Páginas: create-token (fundamentals), variáveis de ambiente do Wrangler, r2/api/tokens,
comandos do Wrangler para o R2, budget-alerts e r2/pricing (atualizada em 30/10/2026).

- **Token:** "My Profile" > "API Tokens" > "Create Token". Para token da conta, o caminho é
  "Manage Account" > "API Tokens". Permissões, recursos da conta, filtro de IP e validade
  podem ser escolhidos. **O valor aparece uma vez só.**
- **Ambiente:** o Wrangler lê `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`. Com o ID da
  conta, ele não precisa consultar a lista de contas.
- **Permissões do R2 para tokens da conta:**
  - "Workers R2 Storage Write/Read" vale para a conta toda.
  - "Workers R2 Storage Bucket Item Write/Read" vale para um bucket só, mas a página **não
    confirma** que o Wrangler funciona com ela. Por isso usei a da conta.
  - Os "R2 API tokens" (chave de acesso e segredo) servem à API compatível com S3, não ao
    Wrangler.
- **`wrangler r2 object put`** (conferido no `--help` da 4.157.0): aceita `--file`,
  `--content-type`, `--cache-control` e `--remote` / `--local`. O script passa `--remote`
  sempre.
- **Alertas de orçamento:**
  - Caminho: "Manage Account" > "Billing" > "Billable Usage" > "Create budget alert" (nome,
    limite em US$ e e-mails).
  - Valem para o gasto de uso da conta toda e **só em contas com pagamento por uso**.
  - Só avisam, não param nada. O limite de gasto que para o uso vale para Workers e Durable
    Objects; a página não cita o R2.
- **Preços** (iguais aos já anotados): gratuito até 10 GB por mês, 1 milhão de operações A e
  10 milhões de B; saída sem cobrança; 100 mil buckets incluídos.

### Wrangler (dependência de desenvolvimento)

- **Versão:** `wrangler` **4.157.0**, exata (`npm install --save-dev --save-exact`). É a
  ferramenta de linha de comando oficial da Cloudflare. Fica só no computador e não entra no
  app (nem no bundle).
- **Por que essa versão:** a mais nova é a 4.166.0, de 20/11. Escolhi a 4.157.0 (03/11/2026)
  para usar uma versão com mais de duas semanas de uso. Exige Node 22.12 ou mais; temos 24.
- **Lockfile:** entraram 86 pacotes no `package-lock.json`. **Nenhuma versão existente
  mudou**, conferido comparando o lockfile antigo com o novo.
- **Scripts de instalação:** o npm 11.17 **não rodou** os do `esbuild` e do `workerd` (aviso
  `allow-scripts`). O `r2 object put` não usa nenhum dos dois, então deixei assim, que é o
  mais seguro.
- **Telemetria:** desligada no script (`WRANGLER_SEND_METRICS=false`).

### Credencial: onde fica e por quê

Credencial genérica `quedo-content-publish` no Gerenciador de Credenciais do Windows: o
usuário é o ID da conta e a senha é o token. O nome da credencial fica em
`scripts/content-hosting.json`.

- **Por que não uma variável de ambiente:**
  - A variável do usuário fica em texto no registro e é herdada por todo programa aberto
    depois (Metro, Gradle, terminais). Isso aumenta a chance de o token aparecer num log.
  - A credencial fica cifrada pelo Windows (DPAPI, presa ao login) e só é lida na hora de
    publicar.
  - Qualquer programa rodando como o usuário consegue lê-la, assim como a variável. O ganho
    é não espalhar o token.
- **Como o script usa:** lê a credencial pela API do Windows (`CredReadW`, pelo PowerShell,
  sem módulo extra) e passa o token **só ao processo do Wrangler**, sem nunca imprimi-lo. Se a
  saída do Wrangler trouxer o token por algum motivo, ele vira `<token>` antes de aparecer.
- **Alternativa:** o script também aceita `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no
  ambiente, e eles têm prioridade sobre a credencial.

### Publicação (`npm run content:publish`)

1. **Valida o catálogo** rodando os testes do catálogo (`src/domain/catalog.test.ts` e
   `src/features/content/embedded.test.ts`). Se falharem, nada é enviado.
2. **Confere que cada vídeo do catálogo existe** em `content/videos/`. Arquivos fora do
   catálogo não são enviados.
3. **Envia primeiro os vídeos e depois o catálogo.** Assim o app nunca recebe um catálogo que
   aponta para um vídeo ainda não enviado.
   - Catálogo: `application/json; charset=utf-8`, com `Cache-Control: public, max-age=300` (5
     min; o app já consulta no máximo uma vez por dia).
   - Vídeos: `video/mp4`, com `public, max-age=31536000, immutable` (o identificador muda
     quando o vídeo muda).
4. **Lê tudo de volta pelo endereço público** e confere: status 200, conteúdo idêntico ao do
   repositório e tipo e cache iguais aos enviados.

**Simulação:** `-- --dry-run` faz só os passos 1 e 2 e mostra o que seria enviado, sem
precisar da credencial.

**Conferido no computador** (em nenhum caso algo foi enviado):
- a simulação;
- catálogo inválido (`contentVersion: 0`): recusado pelos testes;
- vídeo faltando: recusado;
- sem credencial: o script para e mostra a instrução. A leitura do Gerenciador de Credenciais
  compilou e respondeu "não existe".

### Vídeos de teste (`npm run content:test-videos`)

- **ffmpeg 9.0.2:** build "essentials" de gyan.dev, o build para Windows indicado em
  ffmpeg.org. Instalado com `winget install --id Gyan.FFmpeg.Essentials -e --version 9.0.2`.
  - O atalho `ffmpeg` só vale em terminais abertos depois da instalação.
  - O script aceita `FFMPEG=<caminho>`. O executável fica em
    `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg.Essentials_...\bin`.
- **O que o script gera:** `scripts/content-test-videos.js` cria um MP4 por vídeo do catálogo
  em `content/videos/`.
  - Formato: 1280x720, 30 fps, H.264 High, `yuv420p`, CRF 28, sem áudio, sem metadados de
    origem, com `+faststart`.
  - Conteúdo: fundo de uma cor por compulsão, "Vídeo de teste", "A · 3 dias" (A = abstinência,
    B = moderação) e um contador de segundos, para ver que está tocando.
- **Conferência:** o script mede a duração de cada arquivo com o `ffprobe` e compara com o
  `durationSeconds` do catálogo (12 s). Resultado: 10 vídeos de 33 a 37 KB, cerca de 350 KB ao
  todo. Um quadro foi conferido visualmente.
- **Os vídeos de teste ficam no repositório** (`content/videos/`, binários pequenos), para a
  publicação não depender de gerá-los de novo. Os vídeos reais da Fase 7 serão maiores; decidir
  então se ficam fora do git.

### Verificação que impede o `r2.dev` na produção

- **Endereço por variante:** fica no `app.config.ts`, em `resolveContentConfig`.
  - Desenvolvimento e prévia usam o `r2.dev`.
  - A produção fica **sem endereço** (só o catálogo embutido) até o domínio próprio.
  - `CONTENT_BASE_URL` substitui o padrão (servidor falso).
- **Barreira no build:** se a produção apontar para o `r2.dev` ou um subdomínio dele, o
  `app.config.ts` lança erro e o build não sai. O Expo avalia esse arquivo no prebuild, no
  Metro e no EAS. Conferido:
  - `APP_ENV=production CONTENT_BASE_URL=https://pub-....r2.dev npx expo config` termina com
    "A produção não pode usar o endereço de teste do R2";
  - a prévia mostra o `r2.dev`;
  - a produção não mostra endereço nenhum.
- **Segunda barreira, no app:** `resolveContentBaseUrl` (`src/config/variant.ts`) também
  recusa o `r2.dev` na produção. Um domínio que só contém "r2.dev" no meio
  (`r2.dev.example.com`) passa, com teste.
- **Interpretação (a confirmar):** a produção **sem endereço** ainda é aceita, para o
  `check:manifest` de produção continuar funcionando sem o domínio. Quando o domínio existir
  (antes da Fase 8), dá para passar a exigir o endereço na produção.

### Problema encontrado: endereço nulo virava `{}` (defeito do passo 1)

- **O que acontecia:** a serialização da configuração do Expo (`serializeAndEvaluate`, no
  `@expo/config`) trata `null` como objeto (`typeof null === 'object'`) e o transforma em `{}`.
  Com `contentBaseUrl: null`, num Metro ou build sem `CONTENT_BASE_URL`, o app recebia `{}`, e
  `resolveContentBaseUrl` lançava "Endereço do conteúdo inválido" **ao abrir**.
- **Por que não apareceu antes:** no passo 1, o aparelho sempre rodou com o servidor falso
  configurado, e os testes simulam o `expo-constants`.
- **Correção:** sem endereço, a chave fica `undefined` e sai do JSON, com teste. Conferido no
  `expo config` da produção: o `extra` vem sem `contentBaseUrl`.

### Primeira publicação (22/11/2026, 22:30)

- **Token:** criado pelo responsável no painel novo ("Create token" > "Start from scratch" >
  "Start with an Account policy"). O painel mudou em relação à documentação: a política
  mostra a conta ("Include" e a conta do responsável) e uma busca de permissões, em que só
  "Workers R2 Storage" ficou marcada (Read e Edit; o Read vem junto). Validade de 90 dias,
  **até cerca de 20/02/2027**; depois disso, criar outro igual e trocar a senha da credencial.
  O token nunca passou pelo chat.
- **`npm run content:publish`:** catálogo validado, 10 vídeos e o catálogo enviados, e os 11
  conferidos pelo endereço público, todos com status 200, conteúdo igual ao do repositório e
  tipo e cache certos.
- **Leitura por partes** (como o player baixa o vídeo): `Range: bytes=0-99` num vídeo responde
  206, `bytes 0-99/35868`. A raiz do bucket e um vídeo que não existe respondem 404, ou seja,
  o bucket não lista os arquivos.
- **Rastro no computador:**
  - O Wrangler grava logs em `%APPDATA%\xdg.config\.wrangler\logs`. Neles não aparece
    `cfut_` (o começo dos tokens novos), `Bearer` nem `Authorization`.
  - O log confirma a telemetria desligada: "Dispatching disabled".
  - Nada foi criado no repositório: nem `.wrangler/` nem `.env`.
- **No S22** (Metro sem `CONTENT_BASE_URL`): o manifesto do Metro entrega
  `contentBaseUrl` = o `r2.dev`. Na tela de conferência, "Atualizar o catálogo agora"
  respondeu "Consulta feita, sem catálogo mais novo", e a última consulta válida passou de
  18:54:06 para 22:34:25.
  - O catálogo em uso continua o **guardado na versão 2**, que veio do servidor falso no teste
    do passo 1. O publicado é a versão 1 (mais velha): só a hora da consulta muda, como
    previsto (interpretação 1 do passo 1).
  - O aparelho de desenvolvimento fica com essa versão 2 até publicarmos uma versão maior.
- **`adb` travado de novo** antes do teste (`adb devices` sem resposta). Resolvido como no
  AP3: encerrar o `adb.exe` e `adb start-server`.
- **Prévia:** o `expo config` da prévia leva o `r2.dev`. O build de prévia no aparelho fica
  para o roteiro P15, no fim da fase.

### Testes

887 testes (874 no passo 1). Novos:
- `src/config/appConfig.test.ts`: endereço por variante, produção com `r2.dev` recusada e
  chave nunca `null`;
- casos do `r2.dev` em `variant.test.ts`.

`lint`, `typecheck` e `format:check` ok.

## Fase 5 · Passo 3 · Marcos e aba Progresso (22/11/2026)

Branch `fase5/progresso`. Migração própria do passo, como decidido: **`0008`**.

### O que entrou

- **Domínio:** `src/domain/milestones.ts`, com regras puras.
  - **Sequências:** a base da streak até a quebra seguinte. O dia da quebra ainda conta para a
    sequência que termina nele.
  - **Alcances esperados.**
  - **Plano de gravação:** o que gravar, o que celebrar e o que silenciar.
  - **"De novo"** e **linha do tempo.**
  - Os dias dos marcos vêm do catálogo (`getMilestoneDays`), com `MILESTONE_DAYS` só como
    reserva. O próximo marco do Início também passou a vir do catálogo.
- **Banco (`0008`):** só `CREATE TABLE`, um índice e `ALTER TABLE ADD`.
  - `milestone_reaches`: único em (compulsão, marco, base); cascata pela compulsão; CHECKs no dia
    (1 a 3650) e nas chaves de dia.
  - `settings.milestones_checked_on` (ver a interpretação 1).
  - "Apagar meus dados" apaga os alcances.
- **Telas:**
  - aba Progresso: filtro, cabeçalho e linha do tempo;
  - detalhe do marco (`/milestone`);
  - celebração (`/celebration`): um por vez, ou um resumo com mais de dois.
- **Início:** a área da streak de cada card abre o Progresso filtrado, com rótulo e dica para o
  leitor de tela.
- **Quando a conferência roda:** ela grava e abre a celebração por um gancho nas abas
  (`useMilestoneCelebrations`), ao abrir o app, ao voltar do segundo plano, à meia-noite e
  depois de cada gravação.

### Interpretações (a confirmar na revisão)

1. **Coluna nova em `settings`: `milestones_checked_on`**, o último dia em que os alcances
   foram conferidos. A spec (5.9) não lista essa coluna. Ela resolve dois casos:
   - **Primeira abertura da Fase 5:** com a coluna nula, os alcances do passado entram
     celebrados e só o de hoje é celebrado.
   - **Marco acrescentado ao catálogo** num dia que o usuário já passou: entra sem celebração
     atrasada.

   Um marco alcançado com o app fechado (depois da última conferência) é celebrado ao abrir,
   como a spec pede.
2. **Celebração só da sequência atual.** A spec manda marcar como celebrado, sem a tela, o
   marco alcançado **no dia** da quebra. Apliquei a mesma razão ("não aparecer uma celebração
   depois da quebra") a qualquer alcance ainda não celebrado de uma sequência que já terminou.
   Exemplo: marco no domingo, com o app fechado, e recaída na terça; o app abre na quarta sem
   celebrar o de domingo.
3. **Regra do 1 dia:** ele é celebrado só quando a sequência começa num início limpo. Num
   recomeço (base num dia de quebra), nunca. Isso cobre "só na primeira vez" e a recaída
   registrada hoje para ontem. Uma quebra no próprio dia do início também conta como
   recomeço.
4. **Mostrar a celebração já conta como celebrado.** Voltar pelo botão do sistema não faz a
   mesma celebração aparecer de novo.
5. **A celebração só abre com as abas à vista.** Nunca por cima do onboarding, da emergência
   ou de outra tela; ao voltar às abas, o app confere de novo.
6. **Resumo (mais de dois):** cada marco é uma linha que abre o detalhe, mais o "Fechar". Um
   alcance sem o marco no catálogo (lista de reserva) não tem "Ver o marco".
7. **Linha do tempo:** o próximo marco que já tinha sido alcançado antes aparece como
   "Próximo · alcançado antes". Os estados aparecem em texto, não só em cor.
8. **Vídeo no detalhe:** o player é do passo 4.
   - Marco não alcançado: "Disponível ao chegar a N dias".
   - Marco desbloqueado: a seção fica fora até o passo 4, para não deixar um título sozinho
     (visto no S22).
9. **Filtro do Progresso = parâmetro `compulsion` da rota.** O card do Início manda a
   compulsão e os chips trocam o parâmetro.
10. **`free` (marco gratuito) ainda não tem efeito.** As regras de plano são da Fase 6.
11. **Ferramenta "Simular uma streak" fica para o passo 8**, como na ordem da spec. A
    celebração foi conferida no S22 porque a compulsão A estava no dia 7 justamente hoje.

### Revisão do responsável (22/11/2026)

- **Aceitas** as interpretações 1 (`milestones_checked_on`), 2 (celebração só da sequência
  atual) e 8 e 11 (player no passo 4, "Simular uma streak" no passo 8).
- **Textos:** "Desbloqueado antes" virou **"Alcançado antes"** e "Próximo · desbloqueado
  antes" virou **"Próximo · alcançado antes"**, no estado e no que o leitor de tela lê. As
  chaves foram renomeadas para `status.reachedBefore` e `status.nextReachedBefore`.
- **`celebration.summary`** ganhou as formas `_zero`, `_one` e `_other`, como as outras
  chaves com número.

### Problema encontrado e corrigido

**Gravação vazia avisava `dataChanges`.** O teste "rodar de novo não grava nada" mostrou que a
conferência chamava `addMany` e `markCelebrated` com listas vazias. O repositório não grava
nada, mas o invólucro de `observeRepositories` avisa do mesmo jeito. Isso poderia virar um
ciclo entre a conferência, a sincronização do monitoramento e o Início. Agora o repositório só
é chamado quando há o que gravar, com teste.

### Testes

954 testes (887 no passo 2). Novos:
- `src/domain/milestones.test.ts` (32);
- `src/features/milestones/milestoneData.test.ts` (12, com o banco de teste);
- `__tests__/milestones.test.tsx` (13, sobre as rotas reais): Progresso, filtro, detalhe,
  referência, card do Início e celebração (um, dois e resumo);
- repositório (alcances, CHECKs com a mensagem do SQLite, cascata, "Apagar meus dados"),
  migração (`milestone_reaches` e a coluna nova) e próximo marco pelo catálogo.

Os testes do Início e do Perfil desligam a celebração (ela abriria por cima quando a streak de
teste cai num dia de marco).

**Mutação de controle:** seis mudanças em `src/domain/milestones.ts` derrubam testes:
- celebrar o 1 dia num recomeço;
- celebrar sequência encerrada;
- ignorar a última conferência;
- excluir o dia da quebra;
- não silenciar pendentes;
- ignorar o início com N dias.

O arquivo foi restaurado e conferido (idêntico).

`lint`, `typecheck` e `format:check` ok.

### No S22 (22/11, 23:02, development pelo Metro)

- **Cópia de leitura do banco antes e depois:**
  - a `0008` entrou (8 → 9 migrações);
  - nenhuma linha perdida nas outras tabelas: só 1 evento a mais importado do nativo, que é o
    funcionamento normal;
  - `milestones_checked_on = 2026-11-22`.
- **Alcances gravados:** os 10 alcances de A (com as recaídas de 10, 12 e 15/11) e de B
  seguem as regras. Exemplo: o 3 dias de A alcançado em 15/11, dia de uma recaída, ficou
  gravado.
- **Primeira abertura:** só "Você chegou a 7 dias" (A estava no dia 7), com o título do
  marco. Nenhuma celebração do passado nem de B (11 dias).
- **Navegação:** "Ver o marco" abre o detalhe (textos, referência, aviso).
- **Aba Progresso:**
  - A com 7 dias, próximo 14, "Faltam 7 dias", e 1, 3 e 7 alcançados;
  - o filtro mostra as duas compulsões;
  - o card de B no Início abre o Progresso filtrado em B (11 dias, "Faltam 3 dias").
- **Detalhe:** o de 14 dias mostra "Disponível ao chegar a 14 dias"; o de 7, sem seção de
  vídeo.
- **Reabrir o app** não repete a celebração.
- **Fica para o roteiro da fase:**
  - TalkBack, tema claro e fonte no máximo (P13);
  - abrir a referência no navegador (conferida no Jest);
  - o "(versão 2)" nos títulos de B é o catálogo de teste do passo 1, ainda guardado no
    aparelho.
- **`adb` travou três vezes em 22/11** (AP3). Antes de cada uso no aparelho:
  `adb devices` com limite de tempo, e, se travar, encerrar o `adb.exe` e
  `adb start-server`.


## Fase 5 · Passo 4 · Vídeos (22/11/2026)

Branch `fase5/videos`, criada a partir de `fase5/progresso` (PR #38, ainda aberto quando o
passo começou). Este passo não tem migração: nada mudou no banco.

### Documentação conferida

Página do `expo-video` para o SDK 58 (`docs.expo.dev/versions/v58.0.0/sdk/video/`, versão
recomendada ~58.0.14).

- **Plugin:** duas opções, ambas indefinidas por padrão.
  - `supportsBackgroundPlayback: true` acrescenta as permissões `FOREGROUND_SERVICE` e
    `FOREGROUND_SERVICE_MEDIA_PLAYBACK` e o serviço `ExpoVideoPlaybackService`. Conferido no
    código do plugin, em `node_modules/expo-video/plugin/build/withExpoVideo.js`.
  - `supportsPictureInPicture: true` liga `android:supportsPictureInPicture` na atividade
    principal.
  - O manifesto da própria biblioteca só declara `INTERNET`, que o app já tem.
- **Player:**
  - `useVideoPlayer(source, setup)`;
  - `VideoView` com `nativeControls` (padrão `true`) e `fullscreenOptions={{ enable: true }}`;
  - `player.status` vale `idle`, `loading`, `readyToPlay` ou `error`, com o evento
    `statusChange` (`useEvent` de `expo`);
  - `replaceAsync(source)`, `play()` e `pause()`.
- **Cache:** `useCaching: true` na fonte faz um cache persistente, com descarte do menos usado.
  O limite padrão é 1 GB (`Video.setVideoCacheSizeAsync`).
- **Segundo plano:** `staysActiveInBackground` é `false` por padrão e exige a opção de
  reprodução em segundo plano. `showNowPlayingNotification` também é `false`.

### O que entrou

- **`expo-video` ~58.0.14**, instalado com `npx expo install expo-video` (biblioteca nativa já
  confirmada pelo responsável na spec). Entrou só esse pacote no lockfile; nenhuma versão
  existente mudou.
- **Plugin com as duas opções desligadas explicitamente** (`false`, não só omitidas), como a
  spec 5.6 pede: sem serviço, sem permissões novas, sem imagem sobre imagem.
- **Tela `/video`** (`VideoScreen`):
  - nada é baixado antes do toque em "Tocar o vídeo": o player nasce sem fonte;
  - controles do sistema, tela cheia opcional, sem imagem sobre imagem, sem repetição;
  - selo "Conteúdo gerado com IA" quando `aiGenerated`;
  - indicador enquanto carrega;
  - erro ou sem internet: mensagem neutra e "Tentar de novo", que carrega de novo;
  - cache do player (`useCaching`);
  - para ao sair da tela (também com outra tela por cima) e quando o app sai do primeiro
    plano.
- **Detalhe do marco desbloqueado:** botão "Assistir ao vídeo". O não desbloqueado continua
  com "Disponível ao chegar a N dias".
- **O player só toca o vídeo de um marco desbloqueado,** e só com o endereço do conteúdo
  configurado. Abrir a rota com outro marco mostra "Vídeo indisponível".

### Permissões: o ExoPlayer traz duas (encontrado pelo `check:manifest`)

O primeiro build com o `expo-video` foi recusado pelo `check:manifest` por causa de
`android.permission.WAKE_LOCK`. O relatório de mesclagem do manifesto
(`android/app/build/outputs/logs/manifest-merger-debug-report.txt`) aponta a origem:
`androidx.media3:media3-exoplayer:1.9.1`, o ExoPlayer, o motor de vídeo que o `expo-video`
usa no Android. O mesmo manifesto traz `ACCESS_NETWORK_STATE`, que o `check:manifest` só
aceita no desenvolvimento, por causa do dev client. Nenhuma das duas vem da configuração do
plugin.

- **`WAKE_LOCK` (manter o processo acordado):** o ExoPlayer só a usa com `setWakeMode`, e o
  código do `expo-video` não chama isso. A tela acesa durante o vídeo usa `keepScreenOn`, sem
  permissão. Por isso foi **bloqueada em todas as variantes** (`android.blockedPermissions`)
  e entrou na lista de proibidas do `check:manifest`, como a da origem da instalação.
- **`ACCESS_NETWORK_STATE` (tipo de conexão):** o `javap` no `media3-common-1.9.1`
  (`NetworkTypeObserver.getNetworkTypeFromConnectivityManager`) mostra a chamada a
  `getActiveNetworkInfo` dentro de um `catch (SecurityException)`. Sem a permissão, o
  ExoPlayer só trata a rede como desconhecida (afeta a estimativa de banda, não a
  reprodução). Na primeira versão do PR #39, ela foi bloqueada na prévia e na produção.
- **Decisão do responsável (23/11/2026):**
  - **`WAKE_LOCK` continua bloqueada em todas as variantes.**
  - **`ACCESS_NETWORK_STATE` foi liberada em todas as variantes:** saiu do bloqueio da
    prévia e da produção e entrou na lista de permitidas do `check:manifest` (antes, só no
    desenvolvimento). É uma permissão comum, sem pedido ao usuário, e o S22 deve testar o
    mesmo app que os testadores vão receber.
- Testes no `appConfig.test.ts` e no `check-manifest.test.ts` conferem as duas.
- **`check:manifest` depois da decisão (23/11), nas três variantes:**
  - prévia e produção: `prebuild --clean` e `gradlew :app:processReleaseManifest`, que gera
    o manifesto de release, o que vai no APK. **OK** nos três manifestos mesclados de
    `br.com.quedo.app.preview` e de `br.com.quedo.app`;
  - desenvolvimento: build completo instalado no S22 (12m01s), **OK** nos três manifestos;
    entre as permissões, `ACCESS_NETWORK_STATE` sim, `WAKE_LOCK` não.
  - Depois, a pasta `android/` voltou ao desenvolvimento (`br.com.quedo.app.dev`).

### Interpretações (a confirmar na revisão)

1. **Produção sem endereço** (até o domínio próprio, pendência 1 da fase): o vídeo aparece
   como "Vídeo indisponível". O botão do detalhe continua lá.
2. **Endereço do vídeo:** `<endereço>/videos/<id>.mp4`, sem parâmetros nem cabeçalhos que
   identifiquem o usuário (5.13).
3. **Tamanho do cache:** fica no padrão do `expo-video` (1 GB, com descarte automático). Os
   vídeos de teste têm cerca de 35 KB cada; o tamanho dos reais é decisão da Fase 7.

### Testes

964 testes (954 no passo 3). Novo: `__tests__/video.test.tsx` (8, sobre as rotas reais, com
um player falso no lugar do nativo):
- o detalhe abre o player;
- nada carrega antes do toque; depois, a fonte vem com cache e o vídeo toca;
- indicador de carregando;
- selo de IA só no vídeo marcado;
- erro com "Tentar de novo";
- para no segundo plano e ao voltar;
- marco não alcançado e marco sem vídeo ficam indisponíveis.

Também 2 testes novos no `appConfig.test.ts`, com as permissões bloqueadas por variante.

`lint`, `typecheck` e `format:check` ok.

### No S22 (22 e 23/11, perto da meia-noite; development build novo)

- **Builds:** dois development builds com `npm run android:prebuild` e
  `npm run android:install`, ambos com limite de tempo e vigia (15m40s e 12m56s).
  - O primeiro foi recusado pelo `check:manifest` por causa da `WAKE_LOCK` (seção acima).
  - O segundo passou: `OK` nos três manifestos mesclados.
- **Tocar um vídeo:** "Assistir ao vídeo" no marco de 3 dias de A abre o player. Nada toca
  antes do toque; depois, o vídeo de teste vem do `r2.dev` e toca (contador avançando).
- **Sem a `WAKE_LOCK`:** nenhuma falha. No `logcat`, nenhum `SecurityException` nem
  `FATAL`; só o `SCREEN_BRIGHT_WAKE_LOCK` do próprio sistema (`WindowManager`, pela tela
  acesa), que não depende da permissão do app.
- **Segundo plano:** o vídeo estava em 4 s; a tecla Início deixou o app 9 s em segundo plano;
  ao voltar, ele continuava parado em 4 s.
- **Selo de IA:** "Conteúdo gerado com IA" aparece no vídeo de 3 dias de B (o marcado no
  catálogo) e não aparece no de A.
- **Controles do sistema:** com o toque aparecem o botão de tocar e o de tela cheia; o vídeo
  termina nos 12 s.
- **Sem internet (mensagem e "Tentar de novo"):** conferido no Jest. No aparelho, pede o modo
  avião ligado pelo responsável e fica para o roteiro (P2).
- **`adb`** travado de novo antes do primeiro build (AP3): reiniciado.

## Fase 5 · Passo 5 · Notificação de marco no nativo (25/11/2026)

Branch `fase5/notificacao-marco`, a partir da `main` com o PR #39. **Sem migração:** nada
mudou no banco.

### O que entrou

- **Regras "hoje é dia de marco?"** (spec 04, 4.3 e 5.5), iguais em
  `src/domain/milestoneNotification.ts` e `MilestoneRules.kt`, sem nada do Android.
  - **Base efetiva:** a mais recente entre a do JS e a última quebra que o nativo viu e o JS
    ainda não importou (dia reprovado na tela de interrupção, "Tive uma recaída" na
    notificação).
  - **Dia do recomeço, para o aparelho inteiro:** se alguma compulsão está no dia seguinte a
    uma quebra, nenhuma notificação de marco sai. Inclui a recaída registrada hoje para ontem
    (base do JS em ontem, como quebra).
  - **Uma notificação por dia,** mesmo com marco nas duas compulsões.
  - **Início com "há N dias":** quieto até o dia em que o usuário começou no app.
  - **Marco de hoje já celebrado no app:** a notificação não repete.
- **Vetores compartilhados:** `src/domain/vectors/milestone-day.json`, com 17 casos,
  lidos pelo Jest (`vectors.test.ts`) e pelo JUnit (`VectorsTest.milestoneDay`).
- **Agendamento** (`NotificationPlan`, só no nativo, vetores em
  `notification-schedule.json`):
  - o item `Milestone` sai às 9h com o celular em uso ou no primeiro desbloqueio depois das
    9h, pelo mesmo mecanismo do recomeço (`milestoneWaiting`, conferência no desbloqueio);
  - usa a vaga garantida do recomeço no limite de 6 (check-in, marco e 4 preventivas);
  - expira à meia-noite.
  - Seis cenários novos: 9h; duas compulsões; recomeço de outra compulsão; quebra vista pelo
    nativo; limite de 6; configuração anterior à Fase 5.
- **Quebras vistas pelo nativo** (`seenBreaks` no estado das notificações):
  - guardadas com o id do evento (`check_in_answered` com recaída, `day_failed`);
  - **esquecidas quando a configuração nova chega e o evento já não está pendente**. O JS
    sempre importa e confirma os eventos antes de enviar a configuração, então a quebra já
    está na base do JS, inclusive depois de um "Desfazer" no app. Assim, desfazer uma quebra
    no mesmo dia reavalia o marco, como a spec pede (5.5);
  - "Apagar meus dados" (`reset` do nativo) limpa o estado das notificações, com as quebras
    vistas.
- **Notificação** (`Notifier.sendMilestone`, id 1013):
  - canal Lembretes;
  - texto neutro vindo do i18n ("Um novo marco" / "Você chegou a um novo marco. Toque para ver
    o seu progresso."), sem o nome da compulsão;
  - na tela bloqueada, a versão pública neutra, como todas (`NotificationHold`);
  - tocar abre o app, que mostra a celebração.
- **Configuração** (5.10): por compulsão, `streakBaseIsBreak`, `milestoneDays` (do catálogo),
  `milestoneQuietUntilDayKey` e `milestoneCelebratedOnDayKey`, e o texto
  `notifications.milestone`.
  - Sem esse texto (configuração gravada antes da Fase 5), o nativo não calcula marco nenhum.
    A validação da configuração não passou a exigir o texto, para uma configuração antiga
    continuar valendo até o app abrir.
- **Evento:** `notification_sent` do tipo `milestone`, importado como os outros.
- **Ferramenta de teste:** "Disparar marco" na tela de conferência, junto dos outros disparos.
  A spec põe as ferramentas no passo 8, mas esta usa o disparo que já existia
  (`debugFireNotification`, só em build depurável).

### Interpretações (a confirmar na revisão)

1. **Marco já celebrado no app hoje não gera notificação:** se o usuário abriu o app antes
   das 9h e viu a celebração, a notificação seria repetida. A spec não trata do caso.
2. **"Dia do recomeço" pela base efetiva:** é dia de recomeço o dia seguinte a uma quebra de
   qualquer compulsão, com ou sem notificação de recomeço (que só sai se havia streak a
   perder). Assim, a recaída registrada hoje para ontem e a quebra vista pelo nativo ontem
   ficam cobertas pela mesma regra.
3. **Quebra vista pelo nativo esquecida pela confirmação do evento** (ver acima). A
   alternativa, esquecer pela data, falharia no "Desfazer".
4. **O dia reprovado no caminho da verificação (`tick`) também avisa o `NotificationCenter`**,
   como o da resposta à tela já fazia (antes só o segundo agendava o recomeço). Hoje o `tick`
   não produz `DayFailed`; a mudança deixa os dois caminhos iguais.

### Pendência herdada da Fase 4 (5.14): falha intermitente do Jest, resolvida

- **Reproduzida com `npx jest --clearCache`:** com o cache frio, o primeiro teste de quatro
  suítes que montam as rotas reais estourou o limite de 5 s. Eram
  `milestones.test.tsx` ("aba Progresso › sem compulsão ativa", 39 s),
  `profile.test.tsx`, `home.test.tsx` e `onboardingSteps.test.tsx`.
- **Causa:** o `renderRouter` carrega e transforma todas as telas na primeira vez, e esse tempo
  cai dentro do primeiro teste. Não é defeito do app.
- **Correção:** `testTimeout: 20000` na configuração do Jest (`package.json`). Com o cache
  limpo de novo, os 988 testes passaram (61 s); com o cache quente, levam 22 s.

### Testes

988 testes no Jest (964 no passo 4). Novos:
- vetores do dia de marco (17);
- configuração do monitoramento (dias do catálogo, base como quebra, quieto até, celebrado);
- evento `milestone`.

JUnit: 12 classes, sem falhas. Novos:
- `VectorsTest.milestoneDay`;
- seis cenários em `scheduleVectors`;
- `milestoneWaitingExpiresAtMidnight`;
- `stateFromBeforePhase5StillLoads`;
- `milestonesComeFromTheConfigOnlyWithTheirTexts`.

**Mutação de controle:**
- TypeScript, quatro mutações, todas pegas: ignorar a quebra vista, tirar a regra do
  recomeço, ignorar o início com N dias e ignorar o já celebrado.
- Kotlin, três mutações, todas pegas: ignorar a quebra vista, tirar a regra do recomeço e
  tirar o limite de um por dia. Uma delas foi conferida no relatório do JUnit: caiu na
  asserção do vetor "recomeço de outra compulsão hoje", não em erro de compilação.
- Os arquivos foram restaurados e conferidos.

`lint`, `typecheck` e `format:check` ok.

### No S22 (25/11, 23:07, development build novo)

- **Builds:** o primeiro caiu no AP2 duas vezes, com sintomas diferentes:
  - arquivo do `react-native-worklets` preso pelo daemon do Gradle dos testes JUnit. Resolvido
    com `gradlew --stop`, os `java` encerrados e a pasta `cxx/Debug` apagada;
  - depois, `packageDebug` com `IncrementalSplitterRunnable`. Resolvido rodando a instalação
    de novo (1m28s).
  - `check:manifest` OK.
- **Celebração ao abrir:** B chegou a 14 dias hoje e apareceu "Você chegou a 14 dias", com o
  título do marco.
- **Configuração no nativo** (`quedo-monitoring-config.xml`):
  - B com base em 11/11 (início limpo), dias do catálogo e `milestoneCelebratedOnDayKey =
    2026-11-25`;
  - A com base em 15/11 como quebra;
  - o texto neutro do marco chegou.
- **Estado das notificações:** `milestoneSent: false` e `milestoneWaiting: false`. O marco de
  hoje foi celebrado no app, então a notificação não sai (interpretação 1).
- **"Disparar marco":** pelo `dumpsys notification`, a notificação 1013 tem canal
  `reminders`, título "Um novo marco", texto neutro, `vis=SECRET` e versão pública neutra.
  Disparei o recomeço (1012) para comparar, e os dois têm o mesmo padrão.
- **Fica para o roteiro:** ver a tela bloqueada com o S22 bloqueado (P8) e a notificação
  saindo sozinha às 9h com o app fechado. Isso depende da ferramenta "Simular uma streak"
  (passo 8) ou de esperar um marco real sem abrir o app.
- **`adb`:** travado de novo antes do build (AP3), reiniciado.

## Fase 5 · Passo 6 · Histórico de uso, dias anteriores e ponto de partida (25/11/2026)

Branch `fase5/historico-uso`, a partir da `main` com o PR #40. Migração própria: **`0009`**.

### Quanto tempo o Android guarda os eventos de uso (conferido antes de implementar)

- **Documentação oficial** (`UsageStatsManager`, em developer.android.com): no
  `queryEvents`, "Events are only kept by the system for a few days". Não há número exato,
  nem para os eventos, nem para os intervalos diários, semanais, mensais ou anuais.
- Desde o Android 11 (R), as consultas devolvem `null` se o aparelho ainda não foi
  desbloqueado depois de ligar (`UserManager#isUserUnlocked`).
- Eventos usados: `ACTIVITY_RESUMED`, `ACTIVITY_PAUSED` e `ACTIVITY_STOPPED` (API 29) e
  `SCREEN_NON_INTERACTIVE` (API 28), os mesmos das regras do momento.
- **Medido no S22 em 25/11** (`adb shell dumpsys usagestats`, "Database Summary"): **10
  arquivos diários**, de 16/11 às 14h23 a 25/11. Cerca de 10 dias, e o mais antigo começa no
  meio do dia.
- Por isso o nativo guarda o histórico por 21 dias (a spec pede pelo menos 14), e o dia mais
  antigo, que pode começar pela metade, não conta como dia com dados (ver abaixo).

### O que entrou

- **Nativo:**
  - `UsageDays` (puro, JUnit) calcula o uso por dia, hora local e app a partir dos eventos.
    É a mesma conta das regras do momento: sem lançadores, a tela apagada fecha tudo e a
    borda do dia é explícita. O `UsageAccumulator` ganhou a divisão por hora (opcional, com
    o fuso), que só o histórico usa.
  - `UsageHistory` guarda os dias terminados em `files/quedo-usage-history.json`, só dos
    apps de vídeos curtos da configuração, por 21 dias.
  - Os dias que faltam, até 14 para trás, são calculados de uma vez numa só leitura de
    eventos. Isso acontece uma vez por dia, na primeira verificação do serviço do dia, ou
    quando o JS pede.
  - Assim, os **dias anteriores** (primeira abertura da Fase 5 ou acesso ao uso concedido
    depois) entram pela mesma leitura. O dia de hoje é calculado na hora do pedido.
  - `getUsageHistory(fromDayKey)` no módulo. O `reset` ("Apagar meus dados") apaga o arquivo.
- **JS:**
  - `useUsageHistorySync` roda ao abrir o app e ao voltar do segundo plano, **depois** da
    sincronização do monitoramento, que importa as telas de interrupção.
  - Ele pede os últimos 21 dias e grava de forma idempotente, numa transação: as linhas do
    dia são substituídas e o dia é marcado como dia com histórico.
- **Banco (`0009`):** só `CREATE TABLE` e `ALTER TABLE ADD`.
  - `app_usage_hourly`: chave (dia, hora, compulsão, app), cascata pela compulsão, CHECKs de
    hora (0 a 23) e segundos (0 a 3600).
  - `usage_history_days`: dias com histórico.
  - `user_compulsions.baseline_minutes_per_day` e `baseline_source`.
  - `settings.usage_history_since`.
  - "Apagar meus dados" apaga as duas tabelas.
- **Domínio:**
  - `src/domain/usageHistory.ts`: linhas por hora e compulsão, com o desconto das telas de
    interrupção.
  - `src/domain/baseline.ts`: ponto de partida e tempo recuperado.
- **Ferramenta de conferência (5.12):** seção "Histórico de uso" na tela de conferência, com
  os dias com histórico, o uso de hoje, o ponto de partida (ou a data em que aparece) e
  "Importar o histórico agora".

### Regras e interpretações (a confirmar na revisão)

1. **Só os apps de vídeos curtos (moderação).** A spec fala em "por compulsão e app" e em "um
   app nas duas listas conta nas duas". Mas a abstinência não mostra minutos (doc 01, 6.8; spec
   5.8), então guardar o uso dos apps de risco seria juntar dados que nenhuma tela usa.
   - O app que está nas duas listas conta em todas as compulsões de moderação em que estiver.
   - As telas de interrupção das duas compulsões descontam o app.
2. **O desconto da tela de interrupção é feito no JS, para todos os dias**, pelas telas do
   banco (`shown_at` e `responded_at`), e não no nativo só para os dias novos.
   - É um caminho só para os dias anteriores e os novos, testado no Jest. O resultado é o
     mesmo: a sincronização sempre importa as telas antes do histórico.
   - Tela fechada sem resposta (ex.: chamada) não tem fim conhecido e não é descontada.
3. **Dia com histórico** = dia inteiro dentro do período que o Android ainda guarda. O começo
   do período vem do intervalo diário mais antigo que o sistema tem (`queryUsageStats`,
   `INTERVAL_DAILY`, `firstTimeStamp`); os eventos ficam nos mesmos arquivos diários.
   - Um dia sem nenhum evento nesse período (celular parado) é dia **sem uso**, com zero, e
     não dia sem dados.
   - O dia em que o período começa (no meio dele) não conta.
   - O Android registra o uso mesmo sem o acesso concedido ao app; o acesso só libera a
     leitura. Por isso, todo dia dentro do período tem dados.
   - **Primeira versão, corrigida no S22:** a regra exigia eventos no dia e antes dele, dentro
     da janela lida. Em 25/11, 18/11 e 24/11 (dias sem nenhum evento) e o próprio dia de hoje
     (o dia anterior não tinha eventos) ficaram sem dados. O arquivo do nativo passou para a
     versão 2, e a versão 1 é descartada e recalculada.
4. **Ponto de partida:**
   - **Antes do início:** com pelo menos 3 dias com dados entre os 7 antes do início, a média
     deles (`before_start`).
   - **Primeira semana:** senão, a média dos **7 primeiros dias completos com dados** depois
     do início (`first_week`), começando no dia seguinte (o dia do início é incompleto) e
     pulando dias sem dados.
   - **Quem começou antes da Fase 5:** os 7 dias começam depois do dia da primeira importação
     (`settings.usage_history_since`).
   - Calculado uma vez e guardado; mudar os apps depois não recalcula.
   - A data "Disponível a partir de" supõe que os próximos dias terão dados.
5. **Tempo recuperado:**
   - soma dos dias **completos** com histórico, desde o dia seguinte ao início, abaixo do
     ponto de partida;
   - o dia de hoje (ainda em andamento) e o do início (incompleto) ficam fora;
   - "na semana" = os últimos 7 dias completos.
   - A tela que mostra isso é do passo 7 (Estatísticas).
6. **Coluna nova em `settings` (`usage_history_since`) e tabela nova (`usage_history_days`)**,
   que a spec (5.9) não lista. São necessárias para a janela de quem começou antes da Fase 5
   e para separar "dia sem uso" de "dia sem dados". A `monitoring_alerts` da 5.9 fica para o
   passo 7, que a usa.

### Testes

1019 testes no Jest (988 no passo 5). Novos:
- `src/domain/usageHistory.test.ts` (5) e `src/domain/baseline.test.ts` (8);
- `src/features/usage/usageHistorySync.test.ts` (6): importação, desconto, idempotência,
  sem acesso, ponto de partida guardado uma vez, quem começou antes da Fase 5;
- `src/monitoring/usageHistory.test.ts` (leitura do JSON do nativo);
- repositório (importação, CHECKs, cascata, "Apagar meus dados") e migração.

JUnit: `UsageDaysTest` (6):
- sessão que atravessa a hora;
- sessão que atravessa a meia-noite;
- tela apagada, lançador e só os apps pedidos;
- hoje até agora;
- dia com dados e uso zero;
- dia sem dados e dia mais antigo pela metade.

**Mutação de controle** (seis mudanças, todas pegas):
- mínimo de 3 dias virando 1;
- janela incluindo o dia do início;
- ignorar a instalação da Fase 5;
- tempo recuperado contando dias acima;
- sem desconto da tela;
- desconto de tela sem resposta. Nesse último, a falha veio de um erro ao ler o fim da tela,
  não de uma asserção.

`lint`, `typecheck` e `format:check` ok.

### No S22 (25 e 26/11, development build novo)

- **Builds:** `BUILD SUCCESSFUL in 14m 57s`, `check:manifest` OK. Depois da correção da regra
  de "dia com dados", a reinstalação levou 2 min.
  - O Metro iniciado antes do build parou de responder com a porta aberta (AP5) e foi
    reiniciado.
- **Primeira conferência:** 6 dias com histórico, e hoje sem dados. Revelou o problema da
  regra de "dia com dados" (interpretação 3), corrigido.
- **Depois da correção (26/11, 00:03):**
  - **10 dias com histórico, de 17/11 a 26/11:** todo o período que o S22 guarda, sem o dia
    16, que começa no meio.
  - **Ponto de partida de B:** "a partir de 03/12/2026". B começou em 11/11, antes da Fase 5,
    e os 7 dias antes do início já saíram do Android. A janela é de 26/11 a 02/12, depois da
    primeira importação em 25/11.
- **Banco (cópia de leitura):**
  - uso nos dias 20, 21 e 22/11 (os dias de teste da Fase 4), com 25, 1 e 27 min;
  - **desconto das telas conferido com dados reais:** em 20/11, 2.067 s no nativo viraram
    1.518 s no banco (duas telas de interrupção sobre o app); em 21/11, 103 s viraram 100 s;
    em 22/11, sem telas, 1.664 s nos dois.
- **Fica para o roteiro (P10):** num dia sem telas de interrupção, comparar os totais por dia
  e por app com o "Tempo de uso" do Android.
- **Tela de estatísticas e tempo recuperado na tela:** passo 7.

## Fase 5 · Passo 7 · Aba Estatísticas (26/11/2026)

Branch `fase5/estatisticas`, a partir da `main` com o PR #42. Migração própria: **`0010`**.

### O que entrou

- **Banco (`0010`):** só `CREATE TABLE monitoring_alerts` (spec 5.9): `id` do evento nativo,
  `compulsion_id` (cascata), `day_key`, `sent_at`, `kind` (`limit` | `risk_app`) e
  `app_package`. Um CHECK exige o app no aviso de app de risco e nenhum app no aviso de limite
  (a interpretação da leitura da spec: o limite da moderação é somado entre os apps).
- **Importação:** o `limit_reached` deixa de ser descartado e vira uma linha em
  `monitoring_alerts` (com o app, `risk_app`; sem, `limit`). O aviso não mexe no dia (nada de
  contagem nem reprovação). "Apagar meus dados" e "Zerar o dia" (ferramenta) apagam os avisos.
  Nada muda no nativo: os eventos já existiam.
- **Domínio (`src/domain/statistics.ts`):** uso por dia (7 dias), por semana (8), média por
  hora (30 dias), hora de maior uso, apps do filtro, horas das faixas de gatilho, avisos por
  hora, telas respeitadas e ignoradas, dias aprovados e reprovados, sequências, check-ins,
  emergência e horas e minutos. O tempo recuperado continua em `baseline.ts` (passo 6).
- **Ponte (`src/features/stats/statsData.ts`)** e **tela (`StatsScreen.tsx`)**:
  - filtro por compulsão (parâmetro `compulsion` da rota, como no Progresso) e a seção geral
    sempre no fim;
  - **vídeos curtos:** uso por dia com a linha do limite e por semana, com filtro por app
    ("Todos os apps" e cada app com uso no histórico); horários de maior uso com as faixas de
    gatilho destacadas e legenda; tempo recuperado (ou "Disponível a partir de"); alertas
    respeitados e ignorados; dias aprovados e reprovados; sequências;
  - **conteúdo adulto:** sequências e recaídas, check-ins, avisos por notificação e telas de
    interrupção dos apps de risco, com o gráfico por hora e as faixas de gatilho. Sem minutos;
  - **geral:** emergência (vezes e origem) e vitórias.
- **Gráficos sem biblioteca (`charts.tsx`):** barras horizontais com `View` para dias e semanas
  (rótulo e valor em texto acima da barra, que quebram a linha com a fonte no máximo) e 24
  colunas para as horas. Cada gráfico é um elemento só para o leitor de tela, com a descrição
  em texto (todos os valores, "acima do limite", "sem dados" e "faixa de gatilho"). As horas
  de gatilho têm fundo e um traço embaixo na cor `outline` (contraste de 3:1).
- **Sem acesso ao uso:** uso, horários e tempo recuperado dão lugar a um cartão com o motivo e
  "Ver o que fazer" (`/permission-status`); o resto continua. O estado vem de
  `useUsageAccess`, que só lê a permissão (sem sincronizar).
- **Textos:** namespace novo `stats` (`src/i18n/pt-BR/stats.json`), listados no PR.

### Decisões do responsável na revisão do PR #43 (26/11/2026)

1. **Vitórias contam as duas origens:** "A vontade passou?" com sim (botão de emergência) e "Ir
   para a tela inicial" (tela de interrupção), como no doc 01 (6.5.2 e a decisão de
   24/09/2026). A spec 04 (5.8) omitiu a segunda por erro; **o planejamento corrige a spec no
   fechamento da fase**. A seção Geral mostra o total e cada origem separada, com plural
   ("No botão de emergência: 1 vitória", "Na tela de interrupção: 2 vitórias"). As telas de
   todas as compulsões contam, inclusive de uma pausada: a vitória é do usuário. "Ir para a tela
   inicial" continua também como alerta respeitado. `countVictories` em `statistics.ts`.
2. **Aceitas:** a média de horários sem o dia de hoje e a semana de 7 dias corridos terminando
   hoje (pontos 2 e 3 abaixo).
3. **Texto falado:** "zero minuto" e "zero hora" viraram "zero minutos" e "zero horas".

### Interpretações

1. (Vitórias: decidido acima.)
2. **Médias e totais:**
   - **horários de maior uso:** média dos dias **completos** com dados nos últimos 30, **sem
     hoje** (um dia pela metade puxaria para baixo as horas que ainda não chegaram). Sem nenhum
     dia completo: "Disponível a partir de" amanhã;
   - **uso por dia e por semana:** hoje entra com os números até agora;
   - **semana** = 7 dias seguidos, a mais recente terminando hoje (sem escolher se a semana
     começa no domingo ou na segunda). Semana com dias sem dados mostra "N de 7 dias com dados";
   - minutos do dia arredondados para baixo, como o Início; a semana soma os dias.
3. **Linha do limite:** o limite em vigor hoje (`getDailyLimitToday`), o mesmo para os 7 dias.
4. **Dias aprovados** contam desde o dia do início, inclusive (ele também termina); o de hoje só
   conta se já foi reprovado.
5. **Sequências:** a mesma regra da streak e dos marcos (`getStreakSegments`); a sequência
   aparece com a base (o início ou o dia da quebra) e a quebra que a encerrou.
6. **Avisos dos apps de risco por hora:** um gráfico só, com avisos e telas somados; a
   descrição separa os dois. Período: todo o histórico (os avisos, desde esta versão; as
   telas, desde a Fase 4).
7. **Telas fechadas sem resposta** (ex.: chamada) não são respeitadas nem ignoradas: aparecem
   como "Fechados sem resposta", só quando houver.
8. **Filtro por app:** a lista é a dos apps com uso no histórico, do mais usado ao menos usado;
   vale para o uso por dia, por semana e por hora. O tempo recuperado é sempre do total.

### Testes

1064 testes no Jest (1019 no passo 6). Novos:
- `src/domain/statistics.test.ts` (23, com as vitórias das duas origens);
- `src/features/stats/statsData.test.ts` (7), sobre o banco;
- `__tests__/stats.test.tsx` (10), sobre as rotas reais: sem compulsão, sem dados, com dados
  (descrições dos gráficos, faixa de gatilho, tempo recuperado, alertas, dias, sequências),
  "zero minutos" e vitória pela tela de interrupção, filtro por app, sem acesso ao uso,
  abstinência, filtro por compulsão (com as vitórias separadas), parâmetro da rota e aviso
  novo sem sair da tela;
- importação dos avisos, CHECKs, cascata, "Zerar o dia" e "Apagar meus dados"
  (`monitoringEvents.test.ts`) e a migração `0010` (inclusive "preserva todas as linhas").

**Mutação de controle** (seis mudanças, todas pegas): "Emergência" fora dos respeitados; média
por hora com hoje; faixa que só encosta na hora; aprovados contando hoje; dia sem dados como
zero; sequência atual pela mais antiga. Depois da revisão, mais duas nas vitórias (contar
"Emergência" da tela em vez de "Ir para a tela inicial"; total sem as da tela), ambas pegas.

`lint`, `typecheck` e `format:check` ok. Nenhuma mudança no nativo (JUnit sem mudança).

**Cuidado nos testes de tela:** uma streak que cai num dia de marco (3, 7, 14...) abre a
celebração por cima da aba. Os testes usam streaks fora dos marcos.

### No S22 (26/11, 17:36, development pelo Metro, sem build novo)

- O app estava aberto com o JavaScript antigo na memória; foi preciso fechar
  (`am force-stop`) e abrir de novo pelo endereço do Metro.
- **Migração `0010` aplicada sobre o banco existente:** 11 migrações em
  `__drizzle_migrations` e a tabela `monitoring_alerts` vazia (cópia de leitura do banco).
- **Aba com os dados reais:**
  - uso por dia de 20, 21 e 22/11 com 25, 1 e 27 min (os mesmos do passo 6), linha do limite
    de 60 min e filtro com YouTube, X e Instagram;
  - semana de 13/11 a 19/11 com "3 de 7 dias com dados"; horários com a faixa de gatilho
    destacada às 5h e a legenda;
  - tempo recuperado "Disponível a partir de 03/12/2026" (o mesmo do passo 6); 3 telas, todas
    respeitadas; 15 dias aprovados; sequências; emergência 3 vezes (2 pelo Início, 1 pela tela),
    1 vitória;
  - conteúdo adulto com 4 sequências, 3 recaídas e 3 check-ins.
- **Ajustes depois do S22:** "1 h 00 min" virou "1 h", e saiu a linha "Nenhum aviso até agora",
  que repetia as duas de cima. Essas duas mudanças só foram vistas no Jest.
- **Fica para o roteiro (passo 8):** P10 (totais contra o "Tempo de uso" do Android), P11 (sem
  acesso ao uso no aparelho), P13 (TalkBack lendo os gráficos, tema claro e fonte no máximo) e
  um aviso de app de risco real gravado em `monitoring_alerts`.

## Fase 5 · Passo 8 · Ferramentas de teste e Maestro (26/11/2026)

Branch `fase5/ferramentas-maestro`, a partir da `main` com o PR #43. Sem migração.

### Ferramentas de teste (spec 5.12)

Já existiam: "Disparar marco" (passo 5), "Atualizar o catálogo agora" com a versão em uso
(passo 1) e "Histórico de uso" com o ponto de partida (passo 6). Faltava **"Simular uma
streak"**, que entrou na tela de conferência (Perfil → "Monitoramento (base)"):

- escolhe a compulsão (com mais de uma ativa) e a streak (1, 3, 6, 7, 14 ou 30 dias);
- **o que muda** (`src/domain/streakSimulation.ts` e `streakSimulation` no repositório): o
  início vai para hoje − N; as quebras desse dia em diante saem (abstinência: recaídas e o
  check-in do dia; moderação: o dia deixa de ser reprovado, e as contagens ficam); na
  abstinência, os "dias sem recair" do início viram 0 (senão os marcos até eles entrariam sem
  celebração);
- **"Desfazer a simulação"** volta o início, os dias sem recair, o ponto de partida (se foi
  calculado durante a simulação, volta a nulo), as recaídas com os check-ins e os dias
  reprovados, e apaga os alcances de marco criados durante a simulação (os de id maior que o
  maior de antes). Os alcances de antes ficam;
- uma simulação por vez. O registro do que mudou fica no armazenamento chave-valor do
  próprio `expo-sqlite` (`SQLiteStorage`, arquivo `quedo-dev-tools.db`), fora do banco do app:
  sobrevive a fechar o app e não precisou de migração nem de biblioteca nova. Fica fora do
  backup como o resto (`allowBackup: false`). Se não der para guardar, a simulação é desfeita
  na hora;
- a celebração aparece ao voltar às abas, como no uso normal.

**Limite conhecido:** a ferramenta muda só os dados do JS. Uma quebra que o nativo viu com o
app fechado (dia reprovado na tela, "Tive uma recaída" na notificação) continua valendo para a
notificação de marco (é o P7b do roteiro).

### Maestro (spec 5.15)

Três fluxos novos em `.maestro/` (todos começam pelo `onboarding-curto`, que apaga os dados):

- **(g) `g-progresso-e-video.yaml`:** card do Início abre o Progresso filtrado; marco de 3 dias
  desbloqueado com o vídeo de teste tocando (precisa de internet: vem do `r2.dev`); 7 dias
  bloqueado; 60 dias sem vídeo;
- **(h) `h-simular-streak-e-celebracao.yaml`:** "Simular uma streak" de 7 dias, celebração ao
  voltar às abas, "Ver o marco", próximo marco em 14 e "Desfazer a simulação" de volta aos 3 dias;
- **(i) `i-estatisticas.yaml`:** Estatísticas sem dados e depois com emergência ("Sim"),
  recaída de hoje, check-in e as vitórias separadas.

O selo de IA não está no Maestro (o vídeo com o selo é o de 3 dias dos vídeos curtos, e o
onboarding curto só tem conteúdo adulto): fica para o roteiro (P5). Os minutos de uso também
(P10 e P11).

**Ainda não rodados no S22:** eles apagam os dados do app de desenvolvimento, e o roteiro
depende dos dados reais (P10 e o ponto de partida de 03/12). Rodam no bloco aprovado.

### Testes

1071 testes no Jest (1064 no passo 7). Novos: regras e repositório da simulação
(`src/data/streakSimulation.test.ts`, 5) e a ferramenta sobre as rotas reais
(`__tests__/streakSimulation.test.tsx`, 2: simular, celebração "de novo" ao voltar às abas,
o registro que continua e o desfazer; escolha da compulsão). A lista de métodos que gravam
(`changes.test.ts`) ganhou `streakSimulation.apply` e `undo`.

**Mutação de controle** (duas, pegas): o desfazer não apagar os alcances da simulação; a
simulação não zerar os dias sem recair.

**No S22 (26/11, 18:06, development pelo Metro):** a seção "Simular uma streak" aparece na tela
de conferência com as duas compulsões e as streaks, e o armazenamento foi lido sem erro. A
ferramenta não foi usada (fica para o roteiro).

**Cuidado:** depois de parar o Metro pela tarefa em segundo plano, o processo do Node continuou
com a porta 8081. Encerrar pelo `Get-NetTCPConnection -LocalPort 8081` antes de iniciar outro.

## Fase 5 · Roteiro aprovado (26/11/2026)

Roteiro da spec 04 (seção 7, P1 a P15) em blocos, aprovado pelo responsável em 26/11/2026, com
três acréscimos dele (marcados com ➕). A ordem protege os dados reais do app de
desenvolvimento: o que apaga dados fica no bloco E. Antes de cada bloco, o passo a passo do
que tocar no aparelho; os resultados entram nesta seção.

**Estado de partida (26/11):** development build do passo 6 no S22, JavaScript da `main` pelo
Metro (sem código nativo novo desde o passo 6). Conteúdo adulto (streak de 11 dias, desde
15/11) e vídeos curtos (15 dias, desde 11/11; ponto de partida "a partir de 03/12/2026").
Catálogo em uso: versão 2, do `r2.dev`.

### Bloco A · Dados atuais (feito em 28/11, pelo cabo)

- **P6:** tocar na área da streak de cada card do Início abre o Progresso filtrado.
- **P13:** tema escuro e claro, fonte no máximo e TalkBack no Progresso, no detalhe do marco e
  nas Estatísticas (gráficos lidos em texto).
- **P11:** tirar o acesso ao uso, ver o motivo e "Ver o que fazer" nas Estatísticas, com o resto
  continuando; devolver o acesso.
- **P5 com o selo:** "Simular uma streak" de 3 dias nos vídeos curtos (o vídeo de 3 dias é o
  marcado como gerado com IA) e de 7 no adulto; celebração, vídeo tocando, selo quando for o
  caso; "Desfazer a simulação" nos dois.
- **P7:** recaída de hoje e, depois, streak de 7 de novo pela ferramenta: celebração "Você chegou
  de novo a 7 dias", e o vídeo do 7 disponível durante a quebra. No fim, desfazer a simulação e
  a recaída.
- **P8:** "Disparar marco" com o S22 bloqueado: só a versão neutra na tela bloqueada, completa
  no desbloqueio, e o toque abre a celebração.
- ➕ **Aviso real de app de risco** (A, ou B se não der tempo): um app de risco do conteúdo
  adulto **sem** "consumo declarado" (doc 01, 6.5.6: só notificação, sem tela). Usar o app por
  mais de 10 minutos no dia, esperar o aviso por notificação, ver o número em Estatísticas →
  "Avisos dos apps de risco" e a linha em `monitoring_alerts` (cópia de leitura do banco). No
  fim, voltar a lista de apps de risco ao que era.

### Bloco B · Noite de 28/11 → manhã de 29/11 (datas ajustadas: o bloco A foi em 28/11)

- **Notificação de marco às 9h com o app fechado** (pendência do passo 5), **com um marco real**: o
  conteúdo adulto (base em 15/11) chega a 14 dias em 29/11. Sem simulação: o S22 fica longe do
  cabo e o app não é aberto antes das 9h. Às 9h (ou no primeiro desbloqueio depois disso) chega
  a notificação, neutra na tela bloqueada. Conferência no cabo: `dumpsys notification`, a
  celebração ao abrir o app e o estado das notificações no nativo.
- **P10:** em 28/11, usar os vídeos curtos sem chegar ao limite de 1 h (dia sem telas de
  interrupção). Em 29/11, no cabo, comparar os totais do dia e de cada app nas Estatísticas com o
  "Tempo de uso" do Android (Bem-estar digital), com tolerância de 1 minuto por app.
- Se o check-in das 21h for respondido com "Tive uma recaída" (resposta verdadeira, nunca de
  teste), 29/11 vira dia de recomeço: sai o recomeço no lugar do marco, e isso também é
  conferido (P9).

### Bloco C · Noite de 29/11 → 30/11

- **P7b e P9:** em 29/11, no cabo, simular 6 dias no adulto; à noite, longe do cabo, responder
  "Tive uma recaída" pela notificação do check-in, com o app fechado. Em 30/11: só a notificação
  de recomeço, nenhuma de marco (sem a quebra, sairia o de 7 dias). O "Disparar marco" não
  serve aqui: envia fora das regras (ver "Correção do roteiro (P7b)" nos resultados).
- **P9, segundo caso:** registrar uma recaída para ontem: nenhuma notificação de marco nem
  celebração do 1 dia.
- No fim, desfazer a simulação e as recaídas de teste ("Desfazer" do card para ontem).

### Bloco D · Conteúdo (qualquer dia)

- **P3 e P4 pelo servidor falso** (`npm run content:serve`, `adb reverse tcp:8090 tcp:8090` e o
  Metro com `CONTENT_BASE_URL=http://localhost:8090`): catálogo com versão nova e texto de um
  marco alterado (o texto novo aparece, o antigo some); depois um catálogo inválido (o app
  ignora e continua com o anterior, sem erro na tela).
- ➕ **Publicação real no R2:** versão **3** válida do catálogo em `content/catalog.pt-BR.json`
  (texto de teste de um marco alterado), revisada por PR como o código; depois do merge,
  `npm run content:publish -- --dry-run` e `npm run content:publish`. Conferir que o S22 passa da
  versão 2 para a 3 ("Atualizar o catálogo agora" na tela de conferência) e que o texto novo
  aparece. **O catálogo inválido fica só no servidor falso.**
- **P1:** revisar juntos a evidência já registrada (passo 3: primeira abertura sem chuva de
  celebrações; passo 6: dias anteriores do histórico).

### Bloco E · Destrutivo (depois de A a D, ~45 min)

**Apaga os dados do app de desenvolvimento.**

- Os **9 fluxos Maestro** (`npm run e2e`, com o Metro e o `adb reverse`).
- **P2:** desinstalar, modo avião, instalar do zero: marcos e textos do catálogo embutido; o
  vídeo mostra a mensagem de sem internet.
- **P12 pela instalação nova** (decisão do responsável): onboarding com vídeos curtos; o ponto
  de partida sai na hora, com a origem "antes do início" (os 7 dias antes, lidos do Android). No
  dia seguinte, o tempo recuperado coerente com os dias mostrados. A origem "primeira semana"
  fica coberta pelo Jest (o ponto de partida de 03/12 dos dados atuais se perde aqui).
- ➕ **"Apagar meus dados":** antes, anotar o que existe (catálogo em cache, histórico de uso,
  alcances de marco, avisos, `files/quedo-usage-history.json` e a última quebra vista no
  nativo, por leitura com `run-as`). Depois: o **catálogo continua** (mesma versão, sem baixar
  de novo), e somem o histórico de uso (`app_usage_hourly` e `usage_history_days`), os alcances
  de marco, os avisos (`monitoring_alerts`), o histórico do nativo e a última quebra vista.
- **P14:** o responsável lê todos os textos novos da fase (PRs #36 a #44).

### Bloco F · Build de prévia (no fim, ~20 min de build)

- **P15:** build de prévia (`.preview`, outro app; os dados do development não mudam). Conteúdo
  pelo `r2.dev`, vídeo tocando na prévia, ferramentas de teste ausentes, `check:manifest` ok, e
  o build de produção recusado enquanto apontar para o `r2.dev`.

### Resultados

#### Bloco A (28/11, 11:13 a 12:15, pelo cabo)

**Como foi feito (decisão do responsável, 28/11):** depois do P6 e da primeira parte do P13, tudo
pelo `adb` e pelo Maestro, sem pedir toques no aparelho; o responsável só desbloqueou o S22. Nada
foi escrito no banco pelo `adb`: os dados mudaram só pelas telas e ferramentas do app. Uma cópia
**só de leitura** do banco no começo (a "foto de partida") serviu para conferir cada "Desfazer".
Fluxos temporários do Maestro e prints ficaram fora do repositório.

| Item | Resultado |
|---|---|
| **P6** | ✅ A área da streak de cada card abre o Progresso filtrado (vídeos curtos: linha do tempo "B", próximo marco 30) |
| **P13, tema claro e fonte no máximo** (`font_scale` 2.0) | ✅ Progresso, detalhe e todos os cartões das Estatísticas inteiros; gráficos, legenda e filtro por app quebram a linha. **Dois defeitos, corrigidos neste PR** (abaixo) |
| **P13, TalkBack** | ✅ pela árvore de acessibilidade (Maestro), como o responsável aceitou: cada gráfico é anunciado como um texto só ("Uso por dia nos últimos 7 dias. Limite diário: 1 hora. dom., 22/11: 27 minutos; …; Hoje: zero minutos."; "Média de uso por hora. 5 horas: zero minutos, faixa de gatilho; 17 horas: 4 minutos; …"); marcos como "14 dias, Marco de teste A: 14 dias · Próximo"; detalhe com título, texto, "Disponível ao chegar a 14 dias" e a referência como botão. O TalkBack ligou e desligou pelo `adb` (`enabled_accessibility_services`) sem erro no app. **Limite:** neste S22, toques, teclas (Alt + seta) e gestos injetados pelo `adb` não movem o foco do TalkBack, então a fala em si não foi observada. TalkBack desligado e conferido (`touchExplorationEnabled=false`) |
| **P11** | ✅ Acesso ao uso tirado pelo `appops` (`GET_USAGE_STATS ignore`): "Minutos indisponíveis" com o motivo e "Ver o que fazer"; alertas, dias, sequências e geral continuam; o botão abre Permissões ("Parado: falta permitir o acesso a dados de uso"). Devolvido (`allow`): uso de volta e "Acompanhamento: Ativo" |
| **P5 com o selo** | ✅ "Simular uma streak" de 3 dias nos vídeos curtos: "Você chegou **de novo** a 3 dias" ao voltar às abas, detalhe com "Assistir ao vídeo", selo "Conteúdo gerado com IA" e o vídeo de teste tocando ("B · 3 dias", pelo `r2.dev`). Desfeito: banco idêntico à foto de partida |
| **P7** | ✅ Recaída de hoje pelo card: 0 dias e a mensagem de apoio; linha do tempo com o 1 "Próximo · alcançado antes" e o 3 e o 7 "Alcançado antes"; o detalhe do 7 continua com "Assistir ao vídeo" durante a quebra. Simulação de 7 dias: "Você chegou **de novo** a 7 dias". Desfeitos a simulação e a recaída ("Desfazer" do card): banco idêntico; no nativo, bases de volta (15/11 e 11/11) e nenhum recomeço agendado (`restartDayKeys: []`) |
| ➕ **Aviso real de app de risco** | ✅ A Calculadora como app de risco do conteúdo adulto, com "Não" para o consumo declarado. Aberta pelo `adb` às 11:51:09; aviso às 12:01:16 (`limit_reached`; notificação 3088, canal de alertas, "Momento de pausa · Você já passou um tempo aqui hoje. Que tal parar um pouco?", `vis=SECRET` com versão pública). Mais 2 minutos no app: **nenhuma tela de interrupção** (doc 01, 6.5.6). Estatísticas: "1 aviso por notificação", "Nenhuma tela de interrupção até agora" e a barra às 12h ("12 horas: 1 aviso e nenhuma tela"). `monitoring_alerts`: 1 linha `risk_app`, com o app. A lista voltou a Reddit e X (com "Sim") e a configuração do nativo, sem a Calculadora. **A linha do aviso fica no banco** (é a evidência; tirá-la exigiria escrever no banco) |
| **P8** | ✅ "Simular uma streak" de **30** dias (para não mexer no 14 real de 29/11) e "Disparar marco"; app em segundo plano e tela bloqueada pelo `adb` (`keyevent 26` e `224`). Tela bloqueada: as notificações do Quedo aparecem só como "Quedo · Você tem um lembrete." (marco, aviso de app de risco e o de 11:35, do P11) e "Proteção ativa.". Depois do desbloqueio (pelo responsável): "Um novo marco · Você chegou a um novo marco…". O toque abriu o app direto na celebração "Você chegou a 30 dias", e a notificação saiu da cortina. Desfeito: banco idêntico à foto de partida, menos o aviso do item acima |

**Prints aprovados pelo responsável (28/11):** sete painéis (P13, P11, P5, P7, P8 e o aviso do app
de risco), com as cortinas de notificação recortadas só no Quedo, sem notificações pessoais de
outros apps. Ficaram fora do repositório.

**Ajustes do aparelho devolvidos:** tema escuro, fonte em 1.3, nenhum serviço de acessibilidade,
acesso ao uso concedido. A "tela sempre acesa com o cabo" já estava ligada (valor 15) e não foi
mudada.

**Correções do P13 (neste PR, pedidas pelo responsável):**
1. **Rótulo das abas:** com a fonte no máximo, aparecia "Estatísti..." e "Progres...". Agora o
   rótulo fica numa linha e diminui para caber (`adjustsFontSizeToFit`, até 50%). O nome lido pelo
   leitor de tela não muda. Conferido no S22 (os dois rótulos inteiros).
2. **Filtro por app das Estatísticas:** por cerca de 1 segundo, enquanto a lista de apps do
   sistema carregava, apareciam os nomes técnicos ("com.twitter.android"…). Agora só entram no
   filtro os apps com nome conhecido; um app que saiu do aparelho também fica de fora (o uso
   dele continua no total).
3. Testes: 1073 no Jest (dois novos); `lint`, `typecheck` e `format:check` ok.

**Achados para a Fase 8 e depois:**
- A tela bloqueada do S22 está configurada para mostrar só ícones; a versão pública das
  notificações aparece ao abrir a cortina sem desbloquear.
- O Maestro guarda os prints em `~/.maestro/tests/<execução>/`, não no caminho do
  `takeScreenshot`.
- No Maestro, `scrollUntilVisible` espera o elemento 100% visível: com a fonte no máximo, os
  gráficos são mais altos que a tela e precisam de `visibilityPercentage`.

#### Bloco B (noite de 28/11 → 29/11; conferido em 29/11, 11:25 a 11:45, pelo cabo)

O responsável ficou fora de casa e não viu a notificação chegar. As conferências foram feitas
antes de abrir o app, só com leituras (`dumpsys notification`, `dumpsys usagestats`, a fila de
eventos e as preferências do nativo).

- **Notificação de marco com o app fechado (marco real de 14 dias):** ✅ saiu às **11:23:21**, 13 s
  depois do **primeiro desbloqueio do dia** (tela ligada às 11:22:59, desbloqueio às 11:23:09).
  Pelo registro de uso do Android, a tela não foi ligada entre as 16:17 de 28/11 e esse momento,
  então às 9h o celular estava bloqueado e a regra "no primeiro desbloqueio depois das 9h" valeu.
  Texto neutro ("Um novo marco · Você chegou a um novo marco. Toque para ver o seu progresso."),
  canal Lembretes, `milestoneSent: true` no nativo, evento `notification_sent milestone`. Ao abrir
  o app pelo `adb` (sem tocar na notificação): **"Você chegou a 14 dias · Marco de teste A: 14
  dias"**, sem "de novo" (primeira vez).
- **Outros eventos da noite** (fila do nativo): check-in às 21:15:39 (não respondido; a
  notificação expira à meia-noite, então não havia o que responder em 29/11); **preventiva às
  05:15:40** (faixa de gatilho das 5h); um aviso real de app de risco em 28/11, às 13:24:50 (o X,
  que está nas duas listas, chegou a 10 min no dia; sem tela de interrupção depois, porque a tela
  foi desligada às 13:25:17).
- **P10:** ✅ 28/11 sem nenhuma tela de interrupção. Quedo (Estatísticas, por app) contra o
  "Tempo de tela" do Bem-estar digital, aberto pelos Ajustes com o `uiautomator`: **X 10 min = 10
  m; YouTube 0 = 0 m; Instagram 0 = 0 m; total 10 min**. Diferença zero.
- **AP4 de novo** (29/11, 11:32): três recusas do app auxiliar do Maestro
  (`Dialog suppressed … installer is in background` → `VERIFICATION_REJECT`). Contornado com um
  ajudante de `uiautomator dump` + `input tap`; às 11:40 o Maestro voltou a instalar.

**Correção do roteiro (P7b):** "Disparar marco" envia a notificação **fora das regras**
(`NotificationCenter.debugFire`, ferramenta de depuração), então não prova nada sobre a quebra
vista. A prova do P7b passa a ser o **caminho natural**: com a simulação de 6 dias, 30/11 seria o
dia 7; se o nativo usar a quebra que viu ("Tive uma recaída" na notificação de 29/11, com o app
fechado), em 30/11 sai só o recomeço e nenhum marco. Sem a quebra, sairia o marco de 7 dias.

**Preparação do bloco C (29/11, 11:45, no cabo):** "Simular uma streak" de 6 dias no conteúdo
adulto. O nativo recebeu a base 23/11 (`streakBaseDayKey`), sem recomeço agendado. Nenhuma
celebração ao voltar às abas.

#### Bloco C (noite de 29/11 → 30/11; conferido em 30/11, 21:27 a 21:45, pelo cabo)

- **"Tive uma recaída" na notificação do check-in, com o app fechado:** check-in enviado às
  21:02:08 e respondido às 21:02:16 (evento `check_in_answered relapse` de 29/11). O nativo
  guardou a quebra (`seenBreaks` com 29/11).
- **P7b:** ✅ com a base simulada (23/11), 30/11 seria o marco de 7 dias. O nativo usou a quebra
  que viu: **nenhuma notificação de marco** (`milestoneSent: false`) e o **recomeço** ("Um novo
  dia") às **21:26:01**, 3 s depois do único desbloqueio do dia (21:25:58; a tela só acendeu
  antes, às 00:21, sem desbloqueio). Também na fila: preventiva às 05:12:59 e check-in às
  21:15:40. A notificação de marco que estava na cortina era a de 29/11 (11:23:21).
- **P9, primeiro caso (dia seguinte a uma recaída):** ✅ no nativo, só o recomeço e nenhum marco
  (item acima); no app, depois da importação, conteúdo adulto em **1 dia** e **nenhuma
  celebração do 1 dia**.
- **P9, segundo caso (recaída registrada hoje para ontem):** ✅ com "Simular uma streak" de 6
  dias (início em 24/11, sem marco no dia, o que tira a recaída de 29/11 durante a simulação),
  "Registrar recaída" → "Ontem": card em **1 dia**, com a mensagem de apoio e "Recaída
  registrada para ontem · Desfazer", e **nenhuma celebração** (o alcance de 1 dia entrou já
  celebrado). Desfeitos a recaída (no mesmo dia, pelo card) e a simulação.
- **Defeito encontrado (ordem na abertura do app):** ao abrir o app em 30/11 apareceu **"Você
  chegou de novo a 7 dias"**, e não deveria: a sequência simulada (base 23/11) foi quebrada em
  29/11, antes de chegar aos 7. No banco (cópias de leitura antes e depois de abrir): o
  alcance de 7 dias da base 23/11 foi gravado e, **no mesmo segundo** (21:28:46), a recaída de
  29/11 foi importada da fila do nativo. A conferência dos marcos (`useMilestoneCelebrations`)
  rodou **antes** da importação dos eventos (`useMonitoringSync`), viu uma sequência de 7 dias
  que já não existia e abriu a celebração. Depois da importação, o alcance foi silenciado
  (regra de 5.3), mas a tela já estava aberta. **Não depende da simulação:** acontece sempre
  que o dia de um marco vem logo depois de uma quebra que ainda está só na fila do nativo
  ("Tive uma recaída" na notificação ou dia reprovado na tela de interrupção, com o app
  fechado). A correção proposta é fazer a primeira conferência dos marcos, ao abrir e ao
  voltar do segundo plano, esperar a importação dos eventos do nativo.
- **O que não deu para desfazer:** a recaída de teste de 29/11 (e o check-in dela), respondida
  na notificação. Pela regra do app (spec 02), um registro só pode ser desfeito no mesmo dia em
  que foi feito, e escrever no banco pelo `adb` está fora de questão. Ficam também o alcance de
  1 dia da sequência que começa nela (silencioso) e os dois avisos reais de app de risco. Os
  dados do app de desenvolvimento são apagados no bloco E. **Lição para o planejamento de
  testes:** respostas de teste pela notificação não têm "Desfazer" no dia seguinte.

#### Bloco D (30/11, 22:25 a 22:40, pelo cabo)

- **P1:** ✅ pela evidência já registrada: no passo 3 (22/11), a primeira abertura da Fase 5
  sobre os dados reais celebrou só o marco do dia, e os alcances do passado entraram sem tela;
  no passo 6 (25 e 26/11), o histórico trouxe os 10 dias anteriores que o Android tinha.
- **Ponto de partida do catálogo:** o R2 tinha a **versão 1** (a do repositório); o S22 estava
  com a **versão 2**, do servidor falso do passo 1, onde o P3 (v2 válida) e o P4 (v3 inválida) já
  tinham sido feitos adiantados. Como só uma versão maior troca o cache, e o cache não pode ser
  limpo sem escrever no banco ("Apagar meus dados" mantém o catálogo), a ordem foi: publicação
  real primeiro, servidor falso só com catálogo inválido depois.
- ➕ **P3 de verdade, no R2:** ✅ catálogo **v3** revisado por PR (#49: `contentVersion` 3 e
  "(versão 3)" no título do marco de 1 dia dos vídeos curtos). `npm run content:publish` enviou
  e conferiu pelo endereço público (`catalog.pt-BR.json` 200, versão 3). Para o teste ser fiel
  (app com catálogo embutido mais velho), o Metro serviu o código de antes do #49, com a v1
  embutida. Na tela de conferência: antes, "guardado da última consulta, versão 2"; depois de
  "Atualizar o catálogo agora", **"Catálogo atualizado."** e **versão 3**. No Progresso,
  "Marco de teste B: 1 dia (versão 3)", sem "(versão 2)" (Maestro).
- **P4 no servidor falso:** ✅ catálogo **inválido** com versão 4 (dia 3 repetido nos vídeos
  curtos), numa pasta temporária fora do repositório, servido por `content:serve` na 8090, com o
  Metro iniciado com `CONTENT_BASE_URL=http://localhost:8090`. O servidor entregou (`GET 200`);
  o app ignorou ("A consulta falhou…", só na ferramenta de conferência) e **continuou na
  versão 3**, sem erro nas telas. O inválido nunca foi ao R2.
- **Depois:** servidor falso desligado (o `npm run` deixava o `node` vivo na 8090; encerrado pelo
  comando de linha), `adb reverse` da 8090 removido, Metro de volta à `main`. Catálogo em uso:
  "embutido no app, versão 3" (a `main` embute a v3, igual à do R2).

#### Bloco E (30/11, 22:47 a 23:47, pelo cabo)

Plano aprovado pelo responsável com três ajustes: P2 repetido no bloco F com a prévia instalada
do zero em modo avião; confirmar que o app não pede "ignorar otimização de bateria"; e o
passo a passo do TalkBack (5 minutos em Progresso e Estatísticas) depois do onboarding.

- **Bateria:** ✅ o app **não pede** a isenção. Nenhuma referência no código, o `check:manifest`
  passa (`REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` é proibida desde a Fase 4) e o app não está na
  lista de isentos do Doze (`dumpsys deviceidle whitelist`). O que volta ao padrão ao reinstalar
  é só o ajuste manual da Samsung (Configurações → Apps → Quedo → Bateria), que já estava no
  padrão.
- ➕ **"Apagar meus dados":** ✅ foto de leitura antes (catálogo v3 guardado às 22:30, 13 linhas
  em `app_usage_hourly`, 14 em `usage_history_days`, 13 alcances, 2 avisos,
  `files/quedo-usage-history.json` presente). Apagado pelo Perfil (Maestro). Depois: **catálogo
  igual** (versão 3, mesmo `fetched_at`, JSON idêntico: não baixou de novo); zeradas as tabelas
  de histórico, alcances, avisos e as demais; o arquivo de histórico e a fila de eventos do
  nativo sumiram; o estado das notificações do nativo voltou ao zero; a configuração do nativo
  ficou sem compulsões; app nas boas-vindas. **Limite:** a "última quebra vista"
  (`seenBreaks`) **já estava vazia antes**, então este item não prova a limpeza dela.
- **Os 9 fluxos Maestro:** 6 passaram (b a g) e 3 falharam, **todos por defeito dos fluxos**, não
  do app. Os fluxos g, h e i nunca tinham rodado no aparelho, e o (a) não rodava desde a Fase 3:
  - (a) ainda esperava os textos provisórios das abas da Fase 3 ("Ainda sem dados", "Sua
    jornada começa em breve"), que hoje só aparecem sem nenhuma opção escolhida. Corrigido
    (confere os cartões reais pelos `testID`); passou.
  - (i) a aba Estatísticas guarda a rolagem da primeira visita, e "Atual: 0 dias" ficou acima da
    tela. Corrigido (rola para cima antes de conferir); passou.
  - (h) a tela de conferência cresceu: a rolagem até "Simular uma streak" estourou os 20 s
    padrão. Com mais tempo, passou desse ponto e parou adiante: depois de "Ver o marco" na
    celebração, o "voltar" leva à aba de onde a celebração abriu (aqui, o Perfil), e o fluxo
    esperava o Progresso. A spec 04 (5.3) diz que "Ver o marco" "abre o detalhe na aba
    Progresso". **Decisão do responsável (02/12): seguir a spec**, e o fluxo (h) fica como
    está. Seção "Fase 5 · Correção: 'Ver o marco' na aba Progresso".
- **P2 (instalação do zero sem internet):** ✅ desinstalado, modo avião ligado (Wi-Fi também
  desligado e nenhuma rede ativa, conferido), APK de desenvolvimento de 25/11 instalado pelo
  `adb`. O JavaScript veio do Metro pelo cabo. Depois do onboarding: no Progresso, os marcos com
  os textos do catálogo embutido ("Marco de teste A: …" e "Marco de teste B: 1 dia (versão
  3)"); na tela de conferência, "Catálogo em uso: embutido no app, versão 3"; no vídeo do marco
  de 3 dias, "Não foi possível carregar o vídeo. Confira a sua conexão e tente de novo." com
  "Tentar de novo".
- **P12 (ponto de partida na instalação nova):** ✅ onboarding pelo Maestro: conteúdo adulto
  sem recair há 3 dias, Reddit e X como apps de risco com "Sim"; vídeos curtos com Instagram, X e
  YouTube, limite de 60 min; as três permissões concedidas antes pelo `adb`. Ao voltar do
  segundo plano: histórico de 22/11 a 30/11 lido do Android e **ponto de partida de 2 min por
  dia, origem `before_start`**, conferido à mão (23 a 29/11: 742 s nos três apps, média de
  ~1,8 min). Nas Estatísticas: "Ponto de partida: 2 min por dia, a média dos 7 dias antes do
  início." Falta conferir amanhã o tempo recuperado do dia completo.
  - **Tentativa descartada:** na primeira passada, o X não ficou marcado nos vídeos curtos.
    **Causa (confirmada no `maestro.log`): toque errado da automação, não defeito do app.**
    Depois de digitar "X" na busca, o próprio campo de busca passou a ter o texto "X", e o
    seletor `text: X` + `checked: false` casou com ele: o Maestro tocou no `EditText` "Buscar
    app", não no item. O app também não deixou de pré-marcar nada: o X não está entre os
    sugeridos dos vídeos curtos (`SUGGESTED_PACKAGES`), e na segunda passada ficou marcado nas
    duas listas e foi salvo. Lição para os fluxos: na busca de apps, tocar no item pela
    `accessibilityText` da caixa de seleção, nunca pelo texto igual ao da busca. Acrescentado
    depois pelo Perfil, o X **não
    entrou** no ponto de partida (0 min, só Instagram e YouTube). Isso segue a spec (4.4): os
    dias anteriores são lidos uma vez, só dos apps monitorados naquele momento. Refeito com
    "Apagar meus dados" e um onboarding novo, com o X marcado e conferido na tela antes de
    seguir.
- **Modo avião desligado** às 23:47 (Wi-Fi de volta, rede ativa).
- **TalkBack pelo responsável** (02/12, cerca de 5 minutos, com a fala de verdade, que o bloco A
  não conseguiu observar): Progresso (filtro, cabeçalho, linha do tempo e detalhe) e
  Estatísticas (as duas compulsões, os gráficos e o tempo recuperado). ✅ "Tudo lido certo,
  nada estranho." TalkBack desligado depois, conferido pelo `adb`.

#### Bloco E, fim (04/12, 19:15 a 19:35, pelo cabo; branch `fase5/blocos-e-f`)

- **Marcos de verdade ao abrir (antes da conferência):** com o onboarding de 30/11, o S22 ficou
  sem abrir o Quedo Dev até 04/12. Às 19:18:20 o primeiro desbloqueio do dia; às 19:18:34 o
  nativo enviou a notificação de marco ("Um novo marco", neutra), como na regra do primeiro
  desbloqueio depois das 9h. Ao abrir, **duas celebrações, uma de cada vez** (vídeos curtos,
  3 dias; conteúdo adulto, 7 dias), fechadas com "Fechar". ✅ Comportamento previsto (5.3 e 5.5).
- **P12, tempo recuperado:** ✅ nas Estatísticas, vídeos curtos: **"6 min desde o início"** e
  **"6 min nos últimos 7 dias"**, com "Ponto de partida: 2 min por dia, a média dos 7 dias antes
  do início." Conferido pelo Maestro (print fora do repositório).
  - **Conta à mão:** início em 30/11, 23:24; hoje 04/12. Contam os dias completos depois do dia
    do início e antes de hoje: 01, 02 e 03/12, todos com histórico (`usage_history_days`, cópia
    só de leitura do banco). Uso de Instagram, X e YouTube nesses dias: **0 min** (nenhuma linha
    em `app_usage_hourly` desde 30/11). Cada dia rende 2 − 0 = 2 min: **3 × 2 = 6 min**. A
    semana (dias desde 27/11) tem os mesmos três dias: **6 min**.
  - **Do lado do Android:** `dumpsys usagestats` dá tempo de uso 00:00 nos três apps; o
    Instagram só aparece com um "último uso" em 02/12, 22:29, sem tempo visível. Bate com o
    zero.
- **Fluxo (h) completo (apaga os dados):** primeira passada parou na segunda visita ao Perfil:
  a aba guarda a rolagem da primeira visita, e "Minhas escolhas" ficou acima da tela. Corrigido
  (vai direto à rolagem até "Monitoramento (base)") e **passou inteiro às 19:31**: celebração de
  7 dias, "Ver o marco" com o "voltar" no Progresso filtrado ("Próximo marco: 14 dias"),
  "Desfazer a simulação" e a volta aos 3 dias. O S22 ficou com os dados de teste do
  `onboarding-curto` (só conteúdo adulto, 3 dias).
- **P14:** página "Textos da Fase 5" (privada, link enviado ao responsável no chat) com todos os
  textos novos desde o começo da fase (PR #35) até o PR #52, comparados por chave: **159 textos
  que o usuário vê** (Início 1, notificação de marco 2, Progresso 44, Estatísticas 112) e **45
  só do development**, em seção separada. Nenhum texto antigo mudou nem foi removido. Os textos
  do catálogo (marcos e vídeos) ficaram fora: o catálogo atual é de teste.
- **P14 aprovado pelo responsável (04/12), com uma correção:**
  - **O pedido:** "Os avisos por notificação são contados a partir desta versão do app." só
    aparece quando o início da compulsão é anterior ao início do histórico dos avisos (quem
    começou antes da Fase 5). "Ignorados" fica como está.
  - **Início do histórico:** o `when` da migração `0010` no journal do Drizzle (26/11/2026,
    17:15), a que criou a `monitoring_alerts`. Fica em `MONITORING_ALERTS_HISTORY_START`
    (`src/domain/statistics.ts`), e um teste em `migrations.test.ts` confere o valor contra o
    journal. Sem migração nova: o banco não guarda quando a `0010` foi aplicada em cada
    aparelho. No S22, ela entrou em 26/11 às 17:36, minutos depois.
  - **Início da compulsão:** o dia do "Começar" (`startedAt` mais os "há N dias"), como em
    `planMilestoneReaches`. O `startedAt` volta N dias; por ele, quem instalasse em 2027
    com "sem recair há 400 dias" veria a nota sem motivo.
  - **No próprio dia 26/11** não dá para saber a ordem: a nota aparece (na dúvida, avisa).
  - **Na prática:** só aparece em aparelhos com dados de antes de 26/11 (o S22 do
    responsável); todo usuário real começa depois.
  - **Testes:** a regra no domínio (antes, depois, o mesmo dia, "há N dias" e moderação), a
    data contra o journal e a tela, com e sem a nota. Mutação de controle (nota sempre
    visível): pega.
  - **Não conferido no S22:** os dados atuais do S22 são de teste e começaram hoje, então a
    nota não deve aparecer lá; fica para a próxima vez que o app abrir pelo Metro.

#### Bloco F (04/12, 19:35 a 20:40, pelo cabo)

- **Produção apontando para o `r2.dev`: ✅ recusada.**
  - `APP_ENV=production CONTENT_BASE_URL=<o r2.dev> npx expo config` termina com "A produção
    não pode usar o endereço de teste do R2 (r2.dev)…".
  - O `expo prebuild` de produção com o mesmo endereço também para nesse erro, antes de mexer na
    pasta `android/` (continuou `br.com.quedo.app.dev`).
  - Sem endereço, o `expo config` da produção sai sem `contentBaseUrl` (só o catálogo embutido).
- **Build de prévia:**
  - `APP_ENV=preview npm run android:prebuild` (`applicationId 'br.com.quedo.app.preview'`) e
    `gradlew.bat assembleRelease`: **BUILD SUCCESSFUL em 16 min 58 s**, APK de 98 MB.
  - **`check:manifest`: OK** nos três manifestos mesclados do release.
  - **No APK** (`aapt2 dump badging`):
    - pacote `br.com.quedo.app.preview` e **não depurável**;
    - permissões só da lista (com `ACCESS_NETWORK_STATE`, decisão de 23/11, e sem `WAKE_LOCK`);
    - `assets/app.config` com `environment: preview` e o `r2.dev` no `contentBaseUrl`.
  - **Tropeço do comando:** chamado pelo Bash, o `cmd.exe /c "gradlew.bat …"` não achou o
    `gradlew.bat` na pasta atual. Com o caminho completo do `gradlew.bat`, funcionou.
  - O Metro caiu durante o build (AP5), reiniciado no fim.
- **P2 na prévia, instalada do zero em modo avião: ✅**
  - **Antes:** a prévia não estava instalada (só o `.dev`). Modo avião ligado pelo responsável
    e conferido pelo `adb`: `airplane_mode_on` 1, Wi-Fi desligado pelo modo avião, "Active
    default network: none".
  - APK instalado pelo `adb`, sem rede. Primeira abertura e onboarding pelo Maestro (o mesmo
    do `onboarding-curto`: conteúdo adulto, 3 dias): boas-vindas sem erro.
  - **Progresso:** "Marco de teste A: 1 dia · Alcançado", "3 dias · Alcançado", "7 dias ·
    Próximo", 14 e 30 "Ainda não alcançado". Sem rede e instalada do zero, os textos só podem
    vir do catálogo embutido. A tela de conferência não existe na prévia, então não há a linha
    "Catálogo em uso".
  - **Vídeo do marco de 3 dias:** "Não foi possível carregar o vídeo. Confira a sua conexão e
    tente de novo.", com "Tentar de novo" e "Voltar".
  - **Ferramentas de teste ausentes: ✅** o Perfil termina em "Apagar meus dados", sem
    "Monitoramento (base)" e sem "Componentes".
  - **Observação da automação:** o aviso "Ative o acompanhamento" não apareceu. O `launchApp`
    do Maestro concede todas as permissões por padrão (a de notificações estava `granted=true`),
    então não havia o que avisar. Não é defeito do app.
- **Conteúdo pelo `r2.dev` com internet: ✅** modo avião desligado pelo responsável e Wi-Fi
  conectado (rede ativa conferida). O vídeo do marco de 3 dias tocou na prévia: "Vídeo de teste ·
  A · 3 dias" em 3 s, sem selo de IA (este vídeo não é marcado), sem indicador de carga e sem
  erro. A sessão de mídia do `expo-video` aparece para `br.com.quedo.app.preview`. O único
  endereço de conteúdo da prévia é o `r2.dev`.
- **Depois:**
  - **prévia desinstalada**, para o check-in das 21h dela não chegar junto com o do
    development; ela só tinha os dados de teste criados no bloco;
  - `npm run android:prebuild` de desenvolvimento: `android/` de volta a
    `br.com.quedo.app.dev`;
  - Metro reiniciado e `adb reverse tcp:8081` refeito.
- Fluxos temporários e prints fora do repositório.

## Fase 5 · Correção: "Ver o marco" na aba Progresso (02/12/2026)

Branch `fase5/fluxos-maestro`. Achado do fluxo (h) no bloco E (seção acima).

- **Antes:** "Ver o marco" trocava a celebração pelo detalhe (`router.replace`), por cima da aba
  onde a celebração tinha aberto. O "voltar" levava de volta a essa aba (Início ou Perfil).
- **Agora (spec 04, 5.3, decisão do responsável):** a celebração sai da pilha até a aba
  Progresso, filtrada na compulsão (`router.dismissTo`), e o detalhe entra por cima dela
  (`router.push`). O "voltar" cai no Progresso, de qualquer aba. Se a aba não estiver na pilha
  (abertura pela notificação), o `dismissTo` troca a celebração por ela, com o mesmo resultado.
- **Testes** (sobre as rotas reais): celebração sobre o Início e sobre o Perfil, e o resumo com
  mais de dois marcos; nos três, o "voltar" do detalhe cai em `/progress` com a compulsão.
  Mutação de controle (código antigo): os três falham. 1085 testes no Jest.
- **No S22 (02/12, 23:40 a 23:47, pelo cabo):** ✅ cópia do fluxo (h) sem o `clearState` (fora
  do repositório), para não apagar o onboarding de 30/11 antes da conferência do tempo
  recuperado. "Simular uma streak" de 7 dias no conteúdo adulto (real: 5 dias, base 27/11); a
  celebração "Você chegou a 7 dias" abriu **sobre o Perfil**; "Ver o marco" abriu o detalhe e o
  "voltar" **caiu no Progresso filtrado no conteúdo adulto** ("Próximo marco: 14 dias").
  "Desfazer a simulação": banco idêntico à foto de leitura de antes, menos o contador interno
  dos alcances (`sqlite_sequence` 5 → 8) e um evento importado do nativo (abaixo);
  configuração do nativo idêntica; registro da simulação vazio. O (h) completo roda depois da
  conferência do tempo recuperado.
- **Efeito da simulação no nativo (não é defeito):** com a base simulada, hoje virou o dia 7, e
  o nativo enviou a notificação real de marco ("Um novo marco", neutra na tela bloqueada) às
  23:45:29, com `milestoneSent: true`. O "Desfazer" não tira a notificação da cortina, e o
  `milestoneSent` fica até o fim do dia (sem efeito: hoje não é dia de marco de verdade).
  Quem usar a ferramenta num dia sem marco real deve esperar essa notificação.
- **Maestro na tela de conferência:** com duas compulsões, a tela voltou ao topo logo depois da
  rolagem do Maestro, duas vezes, e o toque no chip falhou (pela rolagem do `adb`, a tela fica
  parada). Contornado seguindo da tela já posicionada. Fica a observar se o (h) completo também
  tropeçar nisso.

## Fase 5 · Correção: celebração antes da importação do nativo (30/11/2026)

Branch `fase5/celebracao-apos-importacao`. Defeito encontrado no bloco C do roteiro (seção
"Bloco C" nos resultados). Correção pedida pelo responsável, com a proteção extra.

### Causa

Ao abrir o app e ao voltar do segundo plano, duas coisas disparavam sem ordem: a sincronização do
monitoramento (`useMonitoringSync`, que importa a fila do nativo) e a conferência dos marcos
(`useMilestoneCelebrations`). Uma quebra feita com o app fechado ("Tive uma recaída" na
notificação, dia reprovado na tela de interrupção) só existe na fila. Conferindo antes da
importação, o app via uma sequência que já tinha terminado e abria a celebração.

### O que mudou

1. **A conferência espera a importação:** cada conferência dos marcos (ao abrir, ao voltar do
   segundo plano, à meia-noite e depois de gravações) aguarda `getAppMonitoringSync().sync()`,
   que devolve a rodada em andamento ou uma nova e nunca falha. Se as abas perderem o foco
   enquanto espera, não abre nada.
2. **Proteção extra:** `loadCelebrations` confere, para cada alcance pendente, se ele é da
   **sequência atual** (`isReachOfCurrentSequence`, regra pura em `src/domain/milestones.ts`). Os
   que não são vão para `stale` e são marcados como celebrados **sem a tela**, tanto no gancho
   (antes de abrir a celebração) quanto na própria tela ao montar.
3. **Tela de celebração vazia:** quando, ao montar, não sobra nada para mostrar, ela volta no
   **foco** (`useFocusEffect`). Na montagem, a navegação ainda não sabe da tela anterior
   (`canGoBack()` falso), e sem isso a tela ficava em branco: era exatamente o caso que a
   proteção cobre.

### Testes

1079 no Jest (1073 antes). Novos:
- rotas reais, os dois cenários pedidos, com a quebra gravada "ontem" na fila do monitoramento
  falso e o app aberto no dia do marco: "Tive uma recaída" pela notificação (abstinência) e dia
  reprovado na tela de interrupção (moderação). Nos dois, importa, não celebra e não grava o
  alcance de 7 dias;
- proteção: um alcance pendente de uma sequência que já terminou aparece no banco sem aviso
  (como numa corrida) e a celebração é aberta: a tela marca como celebrado, não mostra nada e
  volta;
- `loadCelebrations` (sequência atual e `stale`) e `isReachOfCurrentSequence`.

**Mutação de controle** (duas, pegas): sem esperar a importação; sem conferir a sequência atual.

### No S22 (30/11, 22:09 a 22:13, development pelo Metro)

A mesma corrida da abertura a frio do bloco C:
- "Simular uma streak" de 7 dias no conteúdo adulto (hoje, dia de marco);
- "Disparar check-in" e, com o app em segundo plano, **"Tive uma recaída"** na notificação: o
  evento ficou só na fila;
- `am force-stop` e abertura a frio pelo Metro.

**Resultado:** nenhuma celebração em 18 s (quatro prints); card em 0 dias com "Hoje: recaída
registrada."; no banco, a importação (22:11:21) veio antes dos alcances, e o 7 da sequência
simulada entrou já celebrado ("marco no dia da quebra", 5.3). Desfeitos a recaída de hoje
("Desfazer" do card) e a simulação: banco idêntico à cópia de antes do teste. **Resíduo:** o
nativo guardou a quebra de teste de 30/11 (`seenBreaks`), então em 01/12 pode sair uma
notificação de recomeço.

### Limite de tempo na espera (pedido do responsável na revisão do PR #48)

- **Sincronização que falha:** já estava coberta. A rodada captura qualquer erro e a promessa
  sempre resolve; a conferência segue na hora.
- **Sincronização que não termina** (o nativo não responde): **não estava coberta**. A
  conferência ficaria esperando para sempre, e nenhuma celebração apareceria mais. Agora a
  espera usa `waitAtMost` (`src/features/milestones/waitAtMost.ts`) com `IMPORT_WAIT_MS` =
  5 s. Depois do limite, a conferência segue sem a importação, com a proteção da sequência
  atual.
- **Testes:** `waitAtMost` (termina, falha e não termina, com relógio falso) e, sobre as rotas
  reais, a sincronização falhando (celebra na hora) e travada (celebra depois do limite).
  Mutação de controle (espera sem limite): pega. 1084 testes no Jest.

## Problemas

### AP1 · Build Android falha no C++ do `react-native-worklets` (caminho longo)

**Sintoma:** `gradlew installDebug` cai após ~10 min em
`:react-native-worklets:buildCMakeDebug[arm64-v8a]` com
`ninja: error: mkdir(CMakeFiles/worklets.dir/C_/Users/User/Documents/GitHub/Aplicativo-Mobile/node_modules/react-native-worklets/Common/cpp/...): No such file or directory`.

**Causa:** o worklets 0.13.1 vem obrigatoriamente com o SDK 58 (dependência
do `expo-router` e do `expo-modules-core`; o protótipo usava a 0.10.1). O
CMake monta o caminho dos objetos repetindo o caminho absoluto do projeto, e o
mais longo chega a **308 caracteres**. O Windows está com caminhos longos
desligados (`LongPathsEnabled = 0`), e o ninja do SDK (CMake 3.22.1, ninja
1.10.2) não lida com caminhos longos. O guia de build no Windows da Software
Mansion cita o mesmo erro e pede ninja 1.12+ e caminhos longos ligados:
<https://docs.swmansion.com/react-native-reanimated/docs/guides/building-on-windows>.

**Tentativa que não funcionou:** `subst Q:` apontando para o projeto.
1. Na raiz da unidade (`Q:\`), o `expo-modules-autolinking` não acha o
   `package.json` e o `settings.gradle` falha.
2. Com `Q:` na pasta `GitHub` (`Q:\Aplicativo-Mobile`), o autolinking funciona,
   mas devolve as bibliotecas pelo caminho real (`C:\Users\...`). O worklets
   seria compilado pelo caminho longo do mesmo jeito.

Unidade removida (`subst Q: /d`).

**Solução (01/11/2026, escolhida pelo responsável entre esta e mover o
repositório para `C:\dev\quedo`):**

1. O responsável ligou `LongPathsEnabled = 1` (PowerShell como administrador):
   `New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name LongPathsEnabled -Value 1 -PropertyType DWORD -Force`
2. CMake **3.31.6** (com **ninja 1.12.1**) instalado no SDK com
   `android.exe sdk install cmake/3.31.6`. O `sdkmanager.bat` responde "Package
   not found" porque o CLI novo usa `cmake/3.31.6`, com barra. Ficou na série
   3.x porque o CMake 4 recusa `cmake_minimum_required` abaixo de 3.5.
3. Nenhuma biblioteca fixa a versão do CMake. O config plugin
   `plugins/with-local-cmake.js` grava `cmake.dir` no `android/local.properties`
   a cada prebuild, e só age se o CMake 3.31.6 existir no SDK da máquina.
   Conferido no `CMakeCache.txt` do worklets: `CMAKE_COMMAND` e
   `CMAKE_MAKE_PROGRAM` apontam para `cmake/3.31.6`.
4. `gradlew --stop` e remoção dos `.cxx` das bibliotecas antes de recompilar.

**Resultado:** `BUILD SUCCESSFUL in 20m 12s` (build limpo), `Installed on 1
device`. **Status:** resolvido.

**Atenção:** o Android Studio, se usado para compilar, também precisa do
Gradle JDK apontado para o Temurin 17 (P1 do protótipo).

### AP2 · Arquivo travado no build do Windows (02/11/2026)

**Sintomas, em dois builds seguidos depois do prebuild do passo 4:**
1. `:react-native-worklets:buildCMakeDebug` falhou com `Unable to delete
   directory ...\intermediates\cxx\Debug\...\obj\arm64-v8a`, no arquivo
   `libc++_shared.so` ("a process has files open").
2. Depois de `gradlew --stop` e da remoção dessa pasta, o C++ recompilou
   (12m48s), mas o `:app:packageDebug` falhou em
   `PackageAndroidArtifact$IncrementalSplitterRunnable`, sem mais detalhe.

**Solução:** rodar `gradlew installDebug` de novo. Passou em 1m58s, sem
nenhuma mudança. Tudo indica arquivos presos por um processo (daemon antigo
do Gradle/Kotlin ou o antivírus), não erro de configuração. Se repetir:
`gradlew --stop`, apagar a pasta citada e tentar de novo antes de investigar
mais a fundo.

### AP3 · `installDebug` parado: `adb` travado (02/11/2026)

**Sintoma:** o build empacotou o APK às 14:29 e ficou 20 minutos parado em
`> Task :app:installDebug`. `adb devices` e `adb shell echo ok` não
respondiam (`timeout` com código 124). É o mesmo P7 do protótipo.

**Solução:**
1. Encerrar o build.
2. Matar o `adb.exe` (`Stop-Process` no PowerShell; o `adb kill-server` também
   trava nesse estado).
3. `adb start-server` e `adb devices`.
4. Instalar o APK já compilado:
   `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`
   (`Success`). Não é preciso recompilar.
5. Refazer o `adb reverse tcp:8081 tcp:8081`.

**Prevenção:** antes de um build longo, conferir `adb shell echo ok`. Em
builds em segundo plano, considerar o tempo: se o log não mudar por vários
minutos em `installDebug`, é o `adb`.

### AP4 · Maestro não instala o app auxiliar: verificação de desenvolvedor (07/11/2026)

**Sintoma:** `maestro test` cai antes do primeiro passo com
`INSTALL_FAILED_VERIFICATION_FAILURE: Install not allowed` ao instalar o
`dev.mobile.maestro` (o app auxiliar que o Maestro instala a cada execução).
Em 07/11, três instalações seguidas foram recusadas (10:39 a 10:41); as de
antes (10:37 e 10:38) e todas as de depois passaram, sem nenhuma mudança no
aparelho nem no fluxo.

**Causa (no `logcat`, `adb logcat -d | grep VerifyApps`):** é a verificação de
desenvolvedor do Android (`[ADV]` nas linhas do Play Protect, processo
`Finsky`), que o Google passou a aplicar no Brasil em 2026. A cada instalação, o
Play Protect consulta o serviço de verificação:
- respondeu a tempo: `Verifier app returned response ... verdict=1`, depois
  `VERIFICATION_ALLOW`;
- não respondeu em 5 s: `Verification task timed out`, o padrão é recusar
  (`Scan verdict: 18`, `VERIFICATION_REJECT`). A janela de "instalar mesmo
  assim" não aparece porque quem instala é o `adb` (`com.android.shell`), "em
  segundo plano".

**Solução usada:** tentar de novo. Não mexi em nenhuma configuração de
segurança do aparelho (Play Protect, "Verificar apps via USB"): isso é decisão
do responsável.

**Atenção:** o próprio app (`npm run android:install`, que também instala pelo
`adb`) pode cair na mesma verificação. Se um build terminar com esse erro, ver
o `logcat` antes de investigar o build.

**De novo em 07/11, às 14:18 a 14:20:** três recusas seguidas do
`dev.mobile.maestro` (ids 203 a 205), todas com `Verification task timed out`.
O `logcat` detalha a regra: `Dialog suppressed: true. Reason: installer is in
background and was not recently interacted with. installer: com.android.shell`
→ `VERIFICATION_REJECT`. A instalação do próprio app pelo Gradle, às 14:18:24,
passou. Para ler a tela sem o Maestro, `adb shell uiautomator dump` (já vem no
Android) e `adb shell input tap` resolvem.

### AP5 · Metro para de responder depois de um build do Gradle (07/11/2026)

**Sintoma:** depois do `gradlew installDebug`, o Metro (iniciado antes do
build) continua com a porta 8081 aberta, mas não responde: `curl
localhost:8081/status` estoura o tempo, e o app abre com a tela vazia. Aconteceu
duas vezes no mesmo dia, as duas logo depois de um build.

**Hipótese (não confirmada):** o vigia de arquivos do Metro olha o projeto
inteiro, e o Gradle escreve milhares de arquivos em `android/` e em
`modules/monitoring-android/android/build/`. Não mudei a configuração do Metro:
se continuar, testar um `blockList` para essas pastas.

**Solução usada:** parar o Metro inteiro (o processo dono da porta 8081, como
em "Cuidado: encerrar o Metro inteiro"), subir de novo, refazer o `adb
reverse` e abrir o app pelo link do dev client. Na dúvida, subir o Metro só
depois do build.


## Decisões do responsável (01/11/2026)

- Pontos 4 a 7 da leitura da spec aprovados e incorporados na spec v0.3
  (`src/config/`, voltar do Android no onboarding, `age_confirmed_at` nulo até a
  Fase 3, enums técnicos nunca em logs).
- **Sentry:** fica para antes da Fase 8. Não instalar agora.
- **Banco:** Drizzle ORM sobre `expo-sqlite`, com o teste de duas migrações no
  aparelho (V11).

## Decisões do responsável (02/11/2026)

- **Limite da moderação somado** (doc 01 v0.6, seção 6.5.4): um limite
  diário por compulsão, valendo para a soma do tempo em todos os apps
  escolhidos; estourado, a interrupção vale em qualquer um deles. Os apps de
  risco da pornografia seguem com 10 minutos **por app** (6.5.6). A
  interface de regras do passo 8 já atende (ver passo 8).
- **`expo-application`** para versão e build da tela "Sobre" (passo 9).
- PR #1 (passos 1 e 2) revisado e integrado na `main`.
- **`expo-system-ui` aprovado** para o passo 5 (tema escuro nativo, V7).
- **`expo-splash-screen` adiado** até haver identidade visual. Até lá, o
  Android 12+ mostra o ícone sobre o fundo da janela.
- **Voltar preditivo:** o template do SDK 58 traz
  `android.predictiveBackGestureEnabled: false`, mantido no `app.config.ts`.
  Com ele desligado, o Android não mostra a animação de prévia do gesto de
  voltar. **Precisa ser testado ligado na Fase 4**, junto com a tela de
  interrupção e o tratamento do voltar.
- Teste do `findForbidden`, simulação do `expo-constants` e Node 24 fixado
  (inclusive no CI) foram pedidos para o passo 3 e estão feitos.
