import { keepNewIntent, LAUNCH_MODE, setSingleTop } from './with-main-activity-single-top';

// Trecho da MainActivity que o prebuild do Expo SDK 58 gera.
const GENERATED = [
  'package br.com.quedo.app.dev',
  '',
  'import android.os.Build',
  'import android.os.Bundle',
  '',
  'import com.facebook.react.ReactActivity',
  '',
  'class MainActivity : ReactActivity() {',
  '  override fun onCreate(savedInstanceState: Bundle?) {',
  '    setTheme(R.style.AppTheme);',
  '    super.onCreate(null)',
  '  }',
  '',
  '  override fun getMainComponentName(): String = "main"',
  '}',
  '',
].join('\n');

describe('setSingleTop', () => {
  it('troca o singleTask do Expo por singleTop (compras do RevenueCat)', () => {
    expect(LAUNCH_MODE).toBe('singleTop');
    const activity = { $: { 'android:name': '.MainActivity', 'android:launchMode': 'singleTask' } };
    expect(setSingleTop(activity).$).toEqual({
      'android:name': '.MainActivity',
      'android:launchMode': 'singleTop',
    });
  });

  it('define o modo mesmo sem valor anterior', () => {
    expect(setSingleTop({ $: {} }).$['android:launchMode']).toBe('singleTop');
  });
});

describe('keepNewIntent', () => {
  it('guarda o link novo no onNewIntent antes de repassar (abertura a frio com singleTop)', () => {
    const result = keepNewIntent(GENERATED);
    expect(result).toContain(
      [
        '  override fun onNewIntent(intent: Intent) {',
        '    setIntent(intent)',
        '    super.onNewIntent(intent)',
        '  }',
      ].join('\n'),
    );
    expect(result.indexOf('setIntent(intent)')).toBeLessThan(
      result.indexOf('override fun getMainComponentName()'),
    );
  });

  it('importa o Intent uma vez, junto dos outros imports', () => {
    const result = keepNewIntent(GENERATED);
    expect(
      result.startsWith(
        'package br.com.quedo.app.dev\n\nimport android.content.Intent\nimport android.os.Build\n',
      ),
    ).toBe(true);
    expect(result.match(/import android\.content\.Intent\n/g)).toHaveLength(1);
  });

  it('não duplica o import se ele já existir', () => {
    const withImport = GENERATED.replace(
      'import android.os.Build',
      'import android.content.Intent\nimport android.os.Build',
    );
    expect(keepNewIntent(withImport).match(/import android\.content\.Intent\n/g)).toHaveLength(1);
  });

  it('não repete a inserção num segundo prebuild', () => {
    const once = keepNewIntent(GENERATED);
    expect(keepNewIntent(once)).toBe(once);
  });

  it('para o prebuild com erro se o modelo do Expo mudar', () => {
    expect(() => keepNewIntent(GENERATED.replace('getMainComponentName', 'componentName'))).toThrow(
      /MainActivity gerada mudou/,
    );
  });
});
