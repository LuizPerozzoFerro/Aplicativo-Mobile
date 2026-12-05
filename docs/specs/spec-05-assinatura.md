# Spec 05: Assinatura, plano gratuito e teste de 7 dias (Fase 6)

> **Status:** rascunho v0.2 · **Última atualização:** 05/12/2026
> **Documentos base:** `docs/01-visao-e-escopo-mvp.md` (v0.12, seções 6.6 e 8) · `docs/02-plano-tecnico.md` (v0.11, seções 2, 3, 6 e 8) · `docs/specs/spec-04-progresso-estatisticas-conteudo.md` (v0.3) · `NOTAS-APP.md`
> **Tipo:** código definitivo. **Só Android.** Sem VPN (D6).

---

## 1. Objetivo

Separar o app em **plano gratuito** e **Premium**, com:
- **7 dias de Premium** ao concluir o onboarding, sem cartão (teste invertido);
- **assinatura mensal e anual** pelo Google Play Billing, gerida pelo **RevenueCat**;
- uma **transição clara** ao fim do teste (ou da assinatura), sem o usuário sentir que o app quebrou;
- o monitoramento **desligado** quando não há Premium.

Na fase de validação (conta de pessoa física, sem divulgação), **nenhuma compra é real**: todas as compras de teste usam testadores de licença.

---

## 2. Escopo

### 2.1 Dentro do escopo
- Regras de plano (gratuito, teste, Premium) no domínio, puras e testadas.
- SDK do RevenueCat (`react-native-purchases`), atrás de uma interface própria, com implementação falsa para testes.
- Tela de assinatura própria, Perfil → Assinatura, restaurar compras e gerenciar a assinatura.
- Teste de 7 dias guardado no aparelho.
- Plano gratuito aplicado em todo o app e no nativo.
- Pausa e retomada de vídeos curtos; "ativar conteúdo adulto" para quem só tinha vídeos curtos.
- Notificações do teste (aviso de fim e fim).
- Contas e produtos no Google Play e no RevenueCat (com o responsável).
- **Primeiro envio** de `br.com.quedo.app` ao **teste interno** do Google Play, para a compra de teste real.

### 2.2 Fora do escopo
- Cobrança real (fase de validação; decisão para antes da Fase 9).
- Pacote de interface do RevenueCat (`react-native-purchases-ui`) e paywalls remotos.
- Ofertas, cupons, testes A/B de preço e teste grátis da loja.
- Login ou conta do usuário (sem login no MVP).
- iOS (Fase 10), Sentry (Fase 8), VPN (D6).

---

## 3. Decisões aplicadas (05/12/2026)

| # | Tema | Decisão |
|---|---|---|
| 1 | Ferramenta | **RevenueCat** sobre o Google Play Billing. Biblioteca nativa `react-native-purchases`, **confirmada pelo responsável**. Usuário só com o **identificador anônimo** do RevenueCat: nada de `logIn`, atributos ou integrações |
| 2 | Tela de assinatura | **Própria**, com i18n, o visual do app e as regras de discrição |
| 3 | Teste de 7 dias | **Guardado só no aparelho.** Reinstalar ou apagar os dados dá um novo teste; aceito, porque impedir exigiria identificar o aparelho |
| 4 | Quando a assinatura aparece | Aviso no fim do onboarding; notificação neutra 1 dia antes do fim do teste; tela de transição; Perfil → Assinatura; ao tocar num recurso Premium |
| 5 | Plano gratuito | Check-in, recomeço e marco até 7 dias; preventivas por gatilho só no Premium; estatísticas dos últimos 7 dias; marcos acima de 7 dias com cadeado (a celebração continua) |
| 6 | Preços | **R$ 19,90 por mês** e **R$ 129,90 por ano** (anual em destaque), revistos pelo responsável por causa da concorrência. Sem teste grátis na loja |
| 7 | Contas e testes | Conta no RevenueCat e perfil de pagamentos (CPF) no Play Console, pelo responsável. Testadores de licença. Na Fase 8, **todos os testadores como testadores de licença** |
| 8 | Teste da compra real | Desenvolvimento com o **Test Store** do RevenueCat; no fim da fase, primeiro envio de `br.com.quedo.app` ao **teste interno**, com o OK do responsável, para a compra de teste pelo Google Play |

---

## 4. Arquitetura

### 4.1 Camadas
| Camada | Responsabilidade |
|---|---|
| `src/domain/plan.ts` | Regras puras: estado do plano (`trial`, `premium`, `free`), o que cada recurso permite em cada estado, datas do teste |
| `src/subscription/` | **Só a integração**: interface própria (`SubscriptionService`): produtos e preços, comprar, restaurar, estado do Premium. Implementação com o RevenueCat e implementação falsa (testes e Maestro) |
| JS do app | Aplica o plano nas telas e envia ao nativo o que ele precisa saber (4.3) |
| Nativo (Kotlin) | Sem Premium, não roda o serviço de monitoramento nem as preventivas. Desliga sozinho no fim do teste, mesmo com o app fechado |

### 4.2 Estado do plano
- **Teste:** de quando o usuário conclui o onboarding até 7 dias depois (`trial_started_at`, `trial_ends_at`, no aparelho). Quem já usava o app ao instalar a Fase 6 ganha o teste a partir da primeira abertura.
- **Premium:** assinatura ativa no RevenueCat (inclui o período de carência do Google Play).
- **Gratuito:** nenhum dos dois.
- O RevenueCat guarda o estado no aparelho. **Sem internet ou com erro, vale o último estado conhecido:** o app nunca rebaixa o usuário por falha de rede.

### 4.3 O que o nativo recebe
- `premium: boolean`, `trialEndsAt` e o **corte de 7 dias** para os marcos no gratuito, na configuração.
- **Fim do teste com o app fechado:** a partir de `trialEndsAt`, sem Premium, o nativo, sem esperar o JS:
  - para o serviço e **não o sobe de novo**, nem depois de religar o aparelho;
  - **não** envia "Proteção pausada" (a parada é de propósito);
  - cancela as preventivas e limita as notificações de marco a até 7 dias;
  - envia a notificação de fim do teste (5.3).
- **Horário do fim:** exatamente 7 × 24 horas depois de concluir o onboarding. Sem alarme exato (decisão da Fase 4), a notificação de fim pode chegar até cerca de 10 minutos depois.
- Essas regras entram nos **vetores compartilhados** (Jest e JUnit).
- **Assinatura paga:** o nativo **não** desliga sozinho na data de renovação (a renovação pode ter acontecido sem o app abrir). Só o JS, ao abrir, rebaixa para o gratuito quando o RevenueCat confirma que a assinatura acabou.

### 4.4 Identificação e privacidade
- Só o identificador anônimo do RevenueCat. **Nunca** enviar atributos, e-mail, compulsões ou qualquer dado do app.
- A chave pública do SDK do RevenueCat pode ficar na configuração do app (é feita para isso). A conta de serviço do Google (JSON) fica **só no painel do RevenueCat**, nunca no repositório, no CI ou em logs.
- Logs do SDK só em desenvolvimento.
- Segurança de dados no Play Console (Fase 7): declarar o **histórico de compras** coletado pelo RevenueCat.

---

## 5. Requisitos

### 5.1 Regras do plano gratuito
| Recurso | Gratuito | Teste e Premium |
|---|---|---|
| Compulsões ativas | 1, **só conteúdo adulto** | Todas |
| Streak, check-in e recaídas | ✅ (conteúdo adulto) | ✅ |
| Botão de emergência | ✅ completo | ✅ |
| Monitoramento, alertas e tela de interrupção | ❌ (serviço desligado) | ✅ |
| Notificações | Check-in, recomeço e marco até 7 dias | Todas, com as preventivas por gatilho |
| Marcos e vídeos | Até 7 dias; acima disso, **cadeado** no texto e no vídeo, mesmo se alcançado | Todos |
| Celebração de marco | ✅ todas (acima de 7 dias, "Ver o marco" mostra o cadeado) | ✅ |
| Estatísticas | **Sequência atual e maior de todo o histórico**; check-ins, recaídas, emergência e vitórias **dos últimos 7 dias**; sem o cartão dos apps de risco | Tudo |

- O cadeado mostra o título do marco e "Disponível no Premium", com botão para a tela de assinatura.
- **No Perfil, no gratuito:** "adicionar vídeos curtos" e "apps de risco" abrem a tela de assinatura. Gatilhos e motivação continuam editáveis (a motivação aparece na emergência).
- O limite de 6 notificações por dia continua valendo nos dois planos.

### 5.2 Teste de 7 dias
- Começa ao concluir o onboarding. O resumo do onboarding ganha um aviso: "Você tem 7 dias de Premium", com o que muda depois.
- O Início mostra, discretamente, quantos dias de teste restam, **contados por dia do calendário**: "7 dias" no dia do onboarding e "Termina hoje" no último dia.
- **Notificação 1 dia antes do fim:** às 9h, ou no primeiro desbloqueio depois das 9h (mesmo mecanismo do recomeço), neutra ("Seu período de teste termina amanhã."). Conta no limite de 6: nesse dia, as preventivas ficam com no máximo 3. **No dia do fim, também no máximo 3**, para a notificação de fim ter vaga.
- Sem cartão e sem nada a cancelar.

### 5.3 Fim do teste (e fim da assinatura)
- **Notificação neutra** no fim do teste, enviada pelo nativo: "Seu período de teste terminou. Toque para ver o que muda." Conta no limite de 6.
- **Tela de transição** na primeira abertura depois do fim, uma vez só: o que continua, o que muda, que a notificação permanente sumiu porque o monitoramento parou, e os botões "Ver os planos" e "Continuar no gratuito".
- **Vídeos curtos pausados:** streak, histórico, marcos e vídeos preservados. **A streak fica congelada** durante a pausa (não cresce nem quebra) e continua de onde parou ao assinar.
  - O estado `paused` (que já existe desde a Fase 3) é a situação atual; a tabela `compulsion_pauses` guarda os períodos que congelam a streak.
  - **O dia do fim conta normalmente** (aprovado, ou reprovado se o limite estourou antes do fim); a pausa começa no dia seguinte. **Ao assinar, o próprio dia já volta a contar.**
  - Hoje as telas e o nativo escondem as compulsões pausadas. Passa a ser assim: **Progresso e Estatísticas** mostram a compulsão como "Pausada"; o **Início** mostra um card pequeno "Pausada", com os dias guardados e o botão "Ver os planos"; o **nativo** continua sem ela (sem marco, recomeço nem monitoramento).
- **Quem tinha só vídeos curtos:** a transição oferece assinar ou **ativar conteúdo adulto**, com as etapas do onboarding dessa compulsão que funcionam no gratuito: **"há quantos dias sem recair" e check-in**, mais **motivação e gatilhos, opcionais**. Apps de risco ficam de fora (não funcionam sem monitoramento).
- A permissão de sobreposição continua concedida, e o app deixa de usá-la.
- O mesmo fluxo vale quando uma assinatura paga termina.

### 5.4 Assinar e voltar ao Premium
- O serviço de monitoramento volta, vídeos curtos saem da pausa, preventivas e alertas voltam, cadeados somem. Se faltar alguma permissão, o fluxo de permissões da Fase 4 aparece.

### 5.5 Tela de assinatura
- **Plano anual pré-selecionado e em destaque**, com o valor total por ano visível e o equivalente por mês; o mensal abaixo, como comparação. Mostrar a economia do anual sobre 12 meses do mensal.
- **Preços vindos da loja**, formatados pelo Google Play; nada de preço fixo no código.
- Lista curta do que o Premium inclui, **sem prometer detecção de sites** (D6) e sem termo explícito.
- Texto obrigatório: renovação automática, periodicidade, cobrança pela conta do Google Play e como cancelar.
- Botões: assinar, restaurar compras, e links para os termos e a política de privacidade (endereços definitivos na Fase 7; até lá, configuráveis).
- Estados: carregando, sem internet, erro da loja, compra pendente, compra cancelada pelo usuário (sem mensagem de erro), sucesso.
- Tema claro e escuro, fonte no máximo, leitor de tela.

### 5.6 Perfil → Assinatura
- Plano atual (teste com dias restantes, Premium com próxima renovação, gratuito).
- "Ver os planos", "Restaurar compras" e "Gerenciar assinatura" (abre a área de assinaturas do Google Play).

### 5.7 Produtos no Google Play e no RevenueCat
- Uma assinatura com dois planos básicos, **mensal** e **anual**, com identificadores neutros (ex.: `premium`, `mensal`, `anual`). Identificadores não podem ser reaproveitados depois de criados.
- Preços: R$ 19,90 por mês e R$ 129,90 por ano. Sem oferta de teste grátis.
- No RevenueCat: um direito de acesso (`premium`) e uma oferta padrão com os dois planos.

### 5.8 Contas (responsável, com passo a passo do Claude Code)
- Conta no RevenueCat (gratuita até US$ 2.500 de receita por mês).
- Perfil de pagamentos no Play Console (pessoa física, CPF e conta bancária).
- Conta de serviço do Google com acesso ao Play Console, para o RevenueCat conferir as compras (credencial só no painel do RevenueCat).
- Testadores de licença: a conta Google do S22.
- **Período de carência** ligado em cada plano básico (padrão do Google Play): durante a carência, o Premium continua.
- Criar o app no Play Console, se ainda não existir, com o identificador `br.com.quedo.app`.
- Nenhuma cobrança real é ativada; antes de qualquer passo que envolva dinheiro, explicar e pedir confirmação.

### 5.9 Primeiro envio ao teste interno
- Build de produção pelo **EAS** (perfil `production`, AAB), com a chave gerida pelo EAS e o **Play App Signing**. Nenhuma chave no repositório.
- Envio ao **teste interno**, só com o OK explícito do responsável na hora. **O primeiro AAB é enviado pelo responsável, à mão, no Play Console** (o envio automático não vale para um app sem nenhum build); esse envio fixa `br.com.quedo.app` para sempre.
- Se o Play Console exigir declarações (serviço em primeiro plano, segurança de dados ou outras) já para o teste interno, o Claude Code confere na documentação e leva ao responsável **antes de preencher qualquer coisa**.
- Conferir no S22, instalado pelo Google Play: compra mensal e anual com o cartão de teste, restaurar, cancelar, expirar (a renovação de teste é acelerada) e a volta ao gratuito.
- Antes de enviar: `check:manifest` de produção ok e a produção sem o endereço `r2.dev` (até o domínio próprio, a produção sai só com o catálogo embutido).

### 5.10 Banco
Uma migração por passo, só acrescentando:
- `settings`: `trial_started_at`, `trial_ends_at`, `plan_transition_seen_at`.
- `compulsion_pauses` (início e fim de cada pausa), para congelar a streak; o estado atual continua em `user_compulsions` (`paused`).

### 5.11 Textos
- Interface no i18n; neutros, acolhedores, sem termo explícito; **listados no PR**.
- A tela de assinatura e a de transição passam pela revisão do responsável antes do roteiro.

### 5.12 Ferramentas de teste (só em desenvolvimento)
- Forçar o estado do plano (teste, Premium, gratuito).
- Escolher entre o **Test Store** do RevenueCat (padrão no desenvolvimento) e o **serviço falso** (usado pelo Maestro, para dar sempre o mesmo resultado).
- Chaves públicas do RevenueCat por variante, por variável de ambiente (como o endereço do conteúdo): development e prévia com a do Test Store; produção com a do Google Play.
- Encurtar o teste (ex.: termina em 2 minutos) e disparar as duas notificações do teste.
- Ver o estado do RevenueCat (sem dados pessoais).

### 5.13 Testes
- **Jest:** regras do plano (todas as linhas da 5.1), datas do teste, último estado conhecido sem internet, pausa e streak congelada, transição, tela de assinatura com o serviço falso.
- **JUnit:** desligamento no fim do teste com o app fechado; assinatura paga não desliga sozinha; limite de 6 com as notificações do teste.
- **Mutação de controle** nos casos principais.
- **Maestro:** teste → gratuito (transição), assinar com o serviço falso, restaurar.

---

## 6. Ordem de execução

1. **Regras do plano** no domínio, teste de 7 dias e migração.
2. **RevenueCat** com o Test Store, atrás da interface própria (biblioteca já confirmada).
3. **Tela de assinatura** e Perfil → Assinatura.
4. **Plano gratuito aplicado:** telas, notificações, marcos, estatísticas e o nativo (desligamento no fim do teste).
5. **Fim do teste:** notificações, tela de transição, pausa de vídeos curtos e "ativar conteúdo adulto".
6. **Contas e produtos** no Google Play e no RevenueCat, com o responsável.
7. **Primeiro envio ao teste interno** (com o OK do responsável) e compra de teste real.
8. **Ferramentas de teste**, Maestro e roteiro manual.

Uma branch e um PR por passo.

---

## 7. Roteiro de verificação manual (no S22)

| # | Roteiro | Esperado |
|---|---|---|
| S1 | Concluir o onboarding numa instalação nova | Aviso dos 7 dias; Início com os dias restantes |
| S2 | Abrir a Fase 6 sobre os dados atuais | Teste de 7 dias a partir de agora; nada perdido |
| S3 | Encurtar o teste e esperar a notificação de aviso | Neutra na tela bloqueada; limite de 6 respeitado |
| S4 | Fim do teste com o app fechado | Serviço para, notificação permanente some, notificação de fim chega |
| S5 | Abrir depois do fim | Tela de transição uma vez; vídeos curtos "Pausada"; marcos acima de 7 dias com cadeado; estatísticas dos últimos 7 dias |
| S6 | Instalação só com vídeos curtos, fim do teste | Oferta de assinar ou ativar conteúdo adulto; ativar funciona |
| S7 | Assinar pelo Test Store | Premium volta: serviço, alertas, preventivas, vídeos curtos retomados com a streak de antes |
| S8 | Sem internet, com Premium | Continua Premium; nada é rebaixado |
| S9 | Tela de assinatura: tema escuro, fonte no máximo, TalkBack | Legível; preços, renovação e cancelamento lidos |
| S10 | Teste interno: compra mensal e anual com o cartão de teste | Premium ativo; aviso de compra de teste do Google |
| S11 | Teste interno: restaurar depois de reinstalar | Premium volta |
| S12 | Teste interno: cancelar e esperar a expiração acelerada | Volta ao gratuito, com a transição |
| S13 | Ler todos os textos novos | Português correto, tom acolhedor, nenhum termo explícito, nenhuma promessa de detectar sites |
| S14 | `check:manifest` nas três variantes | Só as permissões da lista (`com.android.vending.BILLING` incluída) |
| S15 | Religar o S22 depois do fim do teste | O serviço não volta; nenhuma "Proteção pausada" |

---

## 8. Critérios de aceite

- [ ] Regras do plano no domínio, testadas, aplicadas em todo o app e no nativo.
- [ ] Teste de 7 dias com aviso, notificações e transição.
- [ ] RevenueCat atrás da interface própria, só com o identificador anônimo.
- [ ] Tela de assinatura com preços da loja, textos obrigatórios, restaurar e gerenciar.
- [ ] Monitoramento desligado sem Premium, inclusive com o app fechado no fim do teste.
- [ ] Vídeos curtos pausados com streak congelada e retomada ao assinar.
- [ ] Produtos criados; compra de teste real no teste interno, com testador de licença.
- [ ] Nenhuma credencial no repositório; nenhuma cobrança real.
- [ ] Roteiro S1 a S14 com o responsável.
- [ ] `lint`, `typecheck` e `test` no CI; `NOTAS-APP.md` atualizado.

---

## 9. Instruções para o Claude Code

- Ler o `CLAUDE.md`, esta spec, a seção 8 do doc 01 e o `NOTAS-APP.md` antes do passo 1, e trazer as dúvidas antes de implementar (como nas specs 03 e 04).
- **Consultar a documentação oficial atual** do RevenueCat (Expo e Android), do Google Play Billing e das políticas de assinatura do Google Play antes de cada passo.
- `react-native-purchases` está confirmada. Qualquer outra biblioteca com código nativo, conta, cobrança ou **envio à loja** exige explicação e confirmação do responsável na hora.
- Credenciais (conta de serviço, chaves de assinatura) nunca no repositório, no CI ou em logs.
- Não alterar `docs/01`, `docs/02` nem as specs. Divergências vão para o `NOTAS-APP.md` e para o chat de planejamento.
- Responder **sempre em português** (CLAUDE.md, seção 4).
- Nunca afirmar que algo funciona sem evidência.

---

## Histórico de versões

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 05/12/2026 | Primeira versão, com as decisões de 05/12/2026 |
| 0.2 | 05/12/2026 | Leitura do Claude Code (onze pontos): `src/subscription/` só com a integração (4.1); nativo sem subir o serviço depois do fim, sem "Proteção pausada", com o corte de 7 dias nos marcos e vetores compartilhados (4.3); fim exatamente 7 × 24 h, com até ~10 min de atraso na notificação (4.3); dias restantes por calendário (5.2); preventivas com no máximo 3 também no dia do fim (5.2); estado `paused` mais `compulsion_pauses`, dia do fim contando e retomada no mesmo dia, "Pausada" no Progresso, nas Estatísticas e num card do Início (5.3); "ativar conteúdo adulto" sem apps de risco (5.3); estatísticas do gratuito e Perfil no gratuito (5.1); Test Store e serviço falso, chaves por variante (5.12); carência ligada (5.8); primeiro envio manual e declarações levadas ao responsável (5.9); S15 |
