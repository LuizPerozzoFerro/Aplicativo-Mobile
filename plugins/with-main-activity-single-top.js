// Config plugin: troca o `android:launchMode` da MainActivity de `singleTask`
// (o padrão do Expo) para `singleTop` a cada prebuild (spec 05, passo 2;
// NOTAS-APP.md, "Fase 6 · Passo 2").
//
// Por quê: o RevenueCat avisa que, com `singleTask`, a compra pode ser
// cancelada quando o usuário sai do app no meio dela (ex.: para confirmar no
// app do banco) e volta pelo ícone: o Android fecha as telas acima da
// MainActivity, incluindo a do Google Play Billing. Com `singleTop`, a tarefa
// volta como estava. A tela de interrupção tem o próprio `launchMode` e não muda.
//
// Junto, a MainActivity guarda o link novo (`setIntent`) no `onNewIntent`. Com
// `singleTop`, um link que chega com o processo morto e a tarefa nos recentes
// (ex.: "Emergência" na tela de interrupção ou na notificação) recria a
// MainActivity com o intent antigo, o do ícone, e entrega o link pelo
// `onNewIntent` antes de o app carregar. O Expo descarta esse intent enquanto
// o app carrega (`ReactActivityDelegateWrapper.onNewIntent`), e o JS abria o
// Início. Com o `setIntent`, o JS lê o link certo ao terminar de carregar.
const { AndroidConfig, withAndroidManifest, withMainActivity } = require('expo/config-plugins');

const LAUNCH_MODE = 'singleTop';

const INTENT_IMPORT = 'import android.content.Intent';
const MARKER = 'setIntent(intent)';
const ANCHOR = '  override fun getMainComponentName()';
const ON_NEW_INTENT = [
  '  // Guarda o link novo para o JS ler ao terminar de carregar (singleTop: plugin',
  '  // with-main-activity-single-top).',
  '  override fun onNewIntent(intent: Intent) {',
  `    ${MARKER}`,
  '    super.onNewIntent(intent)',
  '  }',
  '',
  '',
].join('\n');

/**
 * @param {{ $: Record<string, string | undefined> }} activity
 */
function setSingleTop(activity) {
  activity.$['android:launchMode'] = LAUNCH_MODE;
  return activity;
}

/**
 * Insere o `onNewIntent` com `setIntent` na MainActivity em Kotlin. Não repete
 * a inserção. Lança erro se o modelo do Expo mudar, para o problema aparecer no
 * prebuild, e não em silêncio no aparelho.
 * @param {string} source
 */
function keepNewIntent(source) {
  if (source.includes(MARKER)) return source;
  if (!source.includes(ANCHOR)) {
    throw new Error(
      'with-main-activity-single-top: a MainActivity gerada mudou; não achei getMainComponentName() para inserir o onNewIntent',
    );
  }
  let result = source.replace(ANCHOR, `${ON_NEW_INTENT}${ANCHOR}`);
  if (!result.includes(`${INTENT_IMPORT}\n`)) {
    const firstImport = /^import /m;
    if (!firstImport.test(result)) {
      throw new Error('with-main-activity-single-top: MainActivity sem imports');
    }
    result = result.replace(firstImport, `${INTENT_IMPORT}\nimport `);
  }
  return result;
}

function withMainActivitySingleTop(config) {
  const withManifest = withAndroidManifest(config, (modConfig) => {
    setSingleTop(AndroidConfig.Manifest.getMainActivityOrThrow(modConfig.modResults));
    return modConfig;
  });
  return withMainActivity(withManifest, (modConfig) => {
    if (modConfig.modResults.language !== 'kt') {
      throw new Error('with-main-activity-single-top: só a MainActivity em Kotlin é suportada');
    }
    modConfig.modResults.contents = keepNewIntent(modConfig.modResults.contents);
    return modConfig;
  });
}

module.exports = withMainActivitySingleTop;
module.exports.setSingleTop = setSingleTop;
module.exports.keepNewIntent = keepNewIntent;
module.exports.LAUNCH_MODE = LAUNCH_MODE;
