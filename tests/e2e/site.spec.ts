import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'
import { projects } from '../../src/data/projects'

const pages = ['/', '/work', '/about', '/contact', ...projects.map((p) => `/work/${p.slug}`)]
const privateRepos = /github\.com\/oluwoleolusi\/(orenia|calorietracker|wolei-sway-website)/i

async function load(page: Page, path: string) {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(path)
  await page.waitForLoadState('networkidle')
  // Bring every lazy image into view so it loads.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 30))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForLoadState('networkidle')
  return errors
}

for (const path of pages) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const errors = await load(page, path)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page).toHaveTitle(/Oluwole Olusi/)
    expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy()
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(`https://oluwoleolusi.live${path}`)

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(0)

    // Poll: under parallel load a lazy image may still be downloading; a broken one never completes.
    await expect
      .poll(
        () =>
          page.$$eval('img', (imgs) =>
            // Images hidden at this breakpoint (display: none) are never fetched, by design.
            // Lazy images inside a horizontal swipe row load as they are swiped toward, so only those within the viewport's width are due.
            imgs
              .filter((i) => {
                const r = i.getBoundingClientRect()
                return i.checkVisibility() && r.right > 0 && r.left < window.innerWidth
              })
              .filter((i) => !i.complete || i.naturalWidth === 0)
              .map((i) => i.currentSrc || i.src),
          ),
        { message: 'images that failed to load', timeout: 10_000 },
      )
      .toEqual([])
    // Every image declares alt; decorative ones use alt="" deliberately.
    const missingAlt = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.hasAttribute('alt')).length)
    expect(missingAlt).toBe(0)

    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href') ?? ''))
    expect(hrefs.filter((h) => privateRepos.test(h)), 'links to private repositories').toEqual([])
    expect(hrefs.filter((h) => !h || h === '#'), 'empty links').toEqual([])

    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
    expect(errors, 'console errors').toEqual([])
  })
}

test('titles and descriptions are unique per route', async ({ page }) => {
  const seen = new Map<string, string>()
  for (const path of pages) {
    await page.goto(path)
    const key = `${await page.title()}|${await page.locator('meta[name="description"]').getAttribute('content')}`
    expect(seen.get(key), `${path} duplicates ${seen.get(key)}`).toBeUndefined()
    seen.set(key, path)
  }
})

test('every internal link resolves to a real page', async ({ page, request }) => {
  const links = new Set<string>()
  for (const path of pages) {
    await page.goto(path)
    for (const h of await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!))) links.add(h.split('#')[0] || '/')
  }
  for (const href of links) {
    if (href.startsWith('/demos/')) {
      expect((await request.get(href)).status(), href).toBe(200)
      continue
    }
    await page.goto(href)
    await expect(page.getByText('This page doesn’t exist', { exact: false }), href).toHaveCount(0)
  }
})

test('unknown routes show the 404 page and unknown projects go to /work', async ({ page }) => {
  await page.goto('/definitely-not-a-page')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('doesn’t exist')
  await page.goto('/work/not-a-project')
  await expect(page).toHaveURL(/\/work$/)
})

test('the four concept demos are still served', async ({ request }) => {
  for (const slug of ['kora', 'northstar', 'taskflow', 'lagos-bistro']) {
    const res = await request.get(`/demos/${slug}/`)
    expect(res.status()).toBe(200)
    expect(await res.text()).toContain('<div id="root">')
  }
})

test('sitemap lists every route', async () => {
  const xml = readFileSync('public/sitemap.xml', 'utf8')
  for (const path of pages) expect(xml).toContain(`<loc>https://oluwoleolusi.live${path}</loc>`)
})

test('Approach link scrolls to the section', async ({ page, isMobile }) => {
  await page.goto('/work')
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
  const nav = isMobile ? page.locator('#mobile-nav') : page.getByRole('navigation', { name: 'Main' })
  await nav.getByRole('link', { name: 'Approach' }).click()
  await expect(page).toHaveURL(/\/#approach$/)
  await expect(page.locator('#approach h2')).toBeInViewport()
})

test('mobile menu opens, traps nothing when closed, and closes on Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only')
  await page.goto('/')
  const menu = page.locator('#mobile-nav')
  await expect(menu.getByRole('link', { name: 'Work' })).toBeHidden()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(menu.getByRole('link', { name: 'Work' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu.getByRole('link', { name: 'Work' })).toBeHidden()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await menu.getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(menu.getByRole('link', { name: 'Work' })).toBeHidden()
})

test('keyboard: skip link works and focus is visible', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop keyboard')
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(outline).not.toBe('none')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('contact form validates, then submits to Netlify Forms (intercepted)', async ({ page }) => {
  let body = ''
  // Never send a real enquiry: answer the Netlify Forms POST locally.
  await page.route('**/', (route) => {
    if (route.request().method() !== 'POST') return route.continue()
    body = route.request().postData() ?? ''
    return route.fulfill({ status: 200, body: 'ok' })
  })
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Enter your name.')).toBeVisible()
  await expect(page.getByLabel('Name')).toBeFocused()

  await page.getByLabel('Name').fill('Test Person')
  await page.getByLabel('Email').fill('not-an-email')
  await page.getByLabel('Message').fill('Hello')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Enter a valid email address.')).toBeVisible()

  await page.getByLabel('Email').fill('test@example.com')
  await page.getByLabel('Project type').selectOption('Web application')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Thanks, Test')).toBeVisible()
  const params = new URLSearchParams(body)
  expect(params.get('form-name')).toBe('contact')
  expect(params.get('email')).toBe('test@example.com')
  expect(params.get('projectType')).toBe('Web application')
  expect(params.get('bot-field')).toBe('')
})

test('the static Netlify form matches the React form fields', async () => {
  const html = readFileSync('index.html', 'utf8')
  for (const name of ['form-name', 'name', 'email', 'projectType', 'message', 'bot-field', 'subject']) {
    expect(html).toContain(`name="${name}"`)
  }
})

test('hero sentence reads as plain text to assistive tech', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('I turn complex ideas into clear, working products.')
  // The inline work is a pointer shortcut only; the same projects are linked properly below.
  for (const chip of await page.locator('h1 a').all()) await expect(chip).toHaveAttribute('tabindex', '-1')
})

test('approach shows judgement on every stage and agents only from stage three', async ({ page }) => {
  await page.goto('/')
  const stages = page.locator('#approach ol > li')
  await expect(stages).toHaveCount(5)
  for (let i = 0; i < 5; i++) await expect(stages.nth(i).getByText('My judgement')).toBeAttached()
  await expect(stages.nth(0)).toContainText('Not delegated.')
  await expect(stages.nth(2)).not.toContainText('Not delegated.')
})

for (const slug of ['agoyin-sauce-special', 'calorie-tracker', 'orenia', 'wolei-sway']) {
  test(`${slug} pins its decisions to a real screen`, async ({ page }) => {
    await page.goto(`/work/${slug}`)
    const notes = page.locator('figure figcaption ol > li')
    expect(await notes.count()).toBeGreaterThanOrEqual(2)
    // One marker on the image per note.
    expect(await page.locator('figure .pin[aria-hidden="true"]').count()).toBe((await notes.count()) * 2)
    // No screenshot is shown twice (breakpoint-specific copies are display: none, so only visible ones count).
    const srcs = await page.$$eval('main img', (imgs) => imgs.filter((i) => i.checkVisibility()).map((i) => i.getAttribute('src')))
    expect(srcs.length).toBe(new Set(srcs).size)
  })
}

test.describe('with motion allowed', () => {
  test.use({ reducedMotion: 'no-preference' })
  test('hero content is fully visible once settled, and nothing waits on animation', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'See the work' })).toBeVisible()
    await page.waitForTimeout(1200)
    const hidden = await page.$$eval('h1 img', (imgs) => imgs.filter((i) => getComputedStyle(i).opacity !== '1').length)
    expect(hidden).toBe(0)
  })
})
