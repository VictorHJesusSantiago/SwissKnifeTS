import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  // `coverage/` e `dist/` são artefatos gerados: lintá-los reporta problemas de código de
  // terceiros (os relatórios HTML do v8 embutem prettify.js) que não podemos corrigir.
  { ignores: ['dist', 'coverage', 'test-results', 'playwright-report'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { ecmaVersion: 2020, globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    // Testes E2E rodam no Node com a API do Playwright. As regras do react-hooks não se aplicam
    // e geram falso positivo no callback `use()` das fixtures, que não é um hook do React.
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['e2e/**/*.ts', '*.config.{ts,js}'],
    languageOptions: { ecmaVersion: 2022, globals: globals.node },
  },
  {
    // Providers de contexto exportam, por design, o componente Provider E o hook consumidor
    // (`useTheme`, `useRole`, ...). Satisfazer `only-export-components` exigiria mover o objeto
    // de contexto e o hook para um módulo separado por contexto — 14 arquivos novos e ~94 sítios
    // de import — para ganhar apenas Fast Refresh em arquivos que quase nunca mudam. A troca não
    // se paga; a regra fica desligada aqui e ativa no resto do código.
    // Se um dia estes arquivos passarem a mudar com frequência, faça a divisão em vez de
    // ampliar esta exceção.
    files: ['src/context/**/*.tsx', 'src/i18n/I18nContext.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // O service worker roda em ServiceWorkerGlobalScope, não em `window`.
    files: ['public/sw.js'],
    languageOptions: { ecmaVersion: 2022, globals: { ...globals.serviceworker, ...globals.browser } },
  },
)
