import { test, expect } from './fixtures'

test('carrega a visão geral e navega para pipelines pelo menu lateral', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /pipelines ci\/cd/i })).toBeVisible()
  await page.getByRole('button', { name: /pipelines ci\/cd/i }).click()
  await expect(page).toHaveURL(/#\/pipelines/)
})

test('abre o command palette com o botão de busca e fecha com Escape', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /buscar em toda a plataforma/i }).click()
  await expect(page.locator('.command-palette')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.command-palette')).toBeHidden()
})

test('alterna para o tema claro em Configurações', async ({ page }) => {
  await page.goto('/#/settings')
  await page.getByRole('button', { name: 'Claro' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('não faz nenhuma requisição a origem externa', async ({ page, baseURL }) => {
  const external: string[] = []
  page.on('request', request => {
    if (!request.url().startsWith(baseURL!) && !request.url().startsWith('data:')) {
      external.push(request.url())
    }
  })
  await page.goto('/')
  await expect(page.getByRole('button', { name: /pipelines ci\/cd/i })).toBeVisible()
  expect(external).toEqual([])
})

test('renderiza com as fontes auto-hospedadas carregadas', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /pipelines ci\/cd/i })).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.fonts.ready.then(() =>
    document.fonts.check('700 16px Manrope') && document.fonts.check('400 16px "DM Mono"')
  ))).toBe(true)
})

/** Todas as rotas do App.tsx. Uma rota nova sem entrada aqui não é coberta pelo teste de reflow. */
const ROUTES = [
  'overview', 'pipelines', 'logs', 'tickets', 'network', 'terraform', 'kubernetes', 'namespaces',
  'services', 'vulnerabilities', 'capacity', 'runbooks', 'assets', 'settings', 'comparator', 'help',
] as const

for (const width of [320, 768, 1280]) {
  test(`não força scroll horizontal do documento a ${width}px em nenhuma rota (WCAG 1.4.10)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const offenders: string[] = []
    for (const route of ROUTES) {
      await page.goto(`/#/${route}`)
      await expect(page.locator('.nav-item').first()).toBeVisible()
      const { doc, client } = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }))
      if (doc > client + 1) offenders.push(`${route}: ${doc}px > ${client}px`)
    }
    expect(offenders).toEqual([])
  })
}

test('respeita prefers-reduced-motion desligando as transições', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const sidebar = page.locator('.sidebar')
  await expect(sidebar).toBeVisible()
  const durationMs = await sidebar.evaluate(el => {
    const raw = getComputedStyle(el).transitionDuration.split(',')[0].trim()
    return raw.endsWith('ms') ? parseFloat(raw) : parseFloat(raw) * 1000
  })
  expect(durationMs).toBeLessThan(1)
})

test('não viola a Content-Security-Policy do build de produção', async ({ page }) => {
  const violations: string[] = []
  page.on('console', message => {
    if (message.type() === 'error' && /Content Security Policy/i.test(message.text())) {
      violations.push(message.text())
    }
  })
  await page.goto('/')
  await expect(page.getByRole('button', { name: /pipelines ci\/cd/i })).toBeVisible()
  expect(violations).toEqual([])
})
