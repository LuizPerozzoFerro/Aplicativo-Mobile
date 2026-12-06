// "Gerenciar assinatura" (spec 05, 5.6): a área de assinaturas do Google Play,
// onde o usuário troca de plano ou cancela. Endereço da documentação do Google
// Play Billing ("Use deep links to allow users to manage a subscription"). A
// forma com `sku` e `package`, que abre direto a assinatura, depende do
// identificador do produto no Google Play, criado no passo 6.
export const MANAGE_SUBSCRIPTIONS_URL = 'https://play.google.com/store/account/subscriptions';
