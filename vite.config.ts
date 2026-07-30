import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** A app é totalmente self-contained: nenhum backend e nenhuma origem externa — as fontes são
 * auto-hospedadas em public/fonts (ver src/styles/fonts.css). Qualquer origem de terceiros
 * adicionada aqui é uma regressão de privacidade: mantenha tudo em 'self'.
 * - `style-src 'unsafe-inline'`: os componentes usam `style={{...}}` e o D3 escreve estilos
 *   inline nos nós do SVG. Removê-lo exigiria extrair todo o estilo dinâmico para CSS.
 * - `blob:` em img-src: exportação de PNG dos grafos e relatórios HTML gerados no cliente.
 * `frame-ancestors` e HSTS são omitidos de propósito: só têm efeito como cabeçalho HTTP real. */
const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

/** Injeta a CSP apenas no build. Em dev o Vite adiciona um script inline de React Refresh que
 * `script-src 'self'` bloquearia, resultando em tela branca sem erro óbvio. */
function cspPlugin(): Plugin {
  return {
    name: 'opsphere-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: () => [{
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP_DIRECTIVES },
        injectTo: 'head-prepend' as const,
      }],
    },
  }
}

export default defineConfig({
  plugins: [react(), cspPlugin()],
  server: { port: 5173, host: true },
})
