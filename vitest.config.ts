import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    exclude: ['node_modules', 'e2e', 'dist'],
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'html', 'lcov'],
      // O gate cobre `utils/` e `hooks/`: a lógica pura e testável, onde os bugs de correção
      // deste audit estavam (ciclos em grafo, undo/redo, escapes de CSV/HTML). Páginas e
      // componentes são cobertos pelos testes E2E do Playwright, não por unidade — incluí-los
      // aqui daria um número grande e sem significado.
      include: ['src/utils/**/*.ts', 'src/hooks/**/*.ts'],
      exclude: ['**/*.test.ts', 'src/utils/sound.ts'],
      thresholds: {
        // Piso deliberadamente acima do atual para que a cobertura não caia sem alguém notar.
        // Suba-o junto com a cobertura real; nunca o abaixe para fazer o CI passar.
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
})
