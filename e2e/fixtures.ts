import { test as base, expect } from '@playwright/test'

/** Mantido em sincronia com `APP_VERSION` em src/data/changelog.ts. */
const APP_VERSION = '1.3.0'

/** Numa sessão nova a app abre o modal de changelog e, na visão geral, inicia o tour guiado.
 * Ambos cobrem a tela com um backdrop que intercepta cliques — sem semear estes valores,
 * qualquer teste que interaja com a UI falha por timeout. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(([version]) => {
      localStorage.setItem('opsphere-seen-version', JSON.stringify(version))
      localStorage.setItem('opsphere-tour-seen', JSON.stringify(true))
    }, [APP_VERSION])
    await use(page)
  },
})

export { expect }
