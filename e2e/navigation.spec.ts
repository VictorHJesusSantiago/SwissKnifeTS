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
  // O FAQ da app afirma que não há servidor nem nuvem envolvidos. Este teste transforma essa
  // afirmação em invariante executável: qualquer CDN de fonte, script ou pixel reintroduzido
  // falha aqui. Foi exatamente assim que o @import do Google Fonts foi detectado.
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
  // document.fonts.check falha se o @font-face não resolveu para um arquivo válido.
  await expect.poll(() => page.evaluate(() => document.fonts.ready.then(() =>
    document.fonts.check('700 16px Manrope') && document.fonts.check('400 16px "DM Mono"')
  ))).toBe(true)
})

/** Todas as rotas do App.tsx. Uma rota nova sem entrada aqui não é coberta pelo teste de reflow. */
const ROUTES = [
  'overview', 'pipelines', 'logs', 'tickets', 'network', 'terraform', 'kubernetes', 'namespaces',
  'services', 'vulnerabilities', 'capacity', 'runbooks', 'assets', 'settings', 'comparator', 'help',
] as const

// 320px é a largura de referência da WCAG 1.4.10 (1280px com zoom de 400%). O critério é sobre o
// DOCUMENTO: tabelas densas e grafos podem rolar dentro do próprio painel, o body não.
// 768px pega o intervalo entre os dois breakpoints, onde regressões passam despercebidas.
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
      // Tolerância de 1px para arredondamento de subpixel.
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
  // .sidebar declara `transition: width .2s`; com movimento reduzido deve cair para ~0.
  // O navegador serializa a duração como "1e-05s", então comparamos o valor numérico em ms.
  const durationMs = await sidebar.evaluate(el => {
    const raw = getComputedStyle(el).transitionDuration.split(',')[0].trim()
    return raw.endsWith('ms') ? parseFloat(raw) : parseFloat(raw) * 1000
  })
  expect(durationMs).toBeLessThan(1)
})

test('não viola a Content-Security-Policy do build de produção', async ({ page }) => {
  // A CSP é injetada apenas no build; este teste roda contra `vite preview`, portanto cobre o
  // artefato real. Uma violação apareceria como erro de console.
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
