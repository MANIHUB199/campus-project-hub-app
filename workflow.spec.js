import { test, expect } from '@playwright/test'
import { seeds, categories, results, defaults, submissionKey } from './catalog.js'

test.use({
  channel: 'chrome',
  launchOptions: { args: ['--enable-unsafe-swiftshader'] },
  baseURL: 'http://127.0.0.1:5173',
  viewport: { width: 1366, height: 850 },
})
test.setTimeout(60000)
const click = (page, name) => page.getByRole('button', { name, exact: true }).click()
const getTitles = (page) => page.locator('article h3 a')
const count = (page, n) =>
  expect(page.locator('.results h2')).toHaveText(n + ' project ' + (n === 1 ? 'idea' : 'ideas'))
const capture = async (page, name) => {
  if (process.env.CAPTURE_DIR)
    await page.screenshot({
      path: process.env.CAPTURE_DIR + '/' + name + '.png',
      animations: 'disabled',
    })
}
test.beforeEach(async ({ page }) => {
  page.setDefaultTimeout(8500)
  await page.goto('/#/all')
  await count(page, 325)
})

test('All pages, 325 unique cards, search, filters, bookmarks and sorting', async ({ page }) => {
  const titles = []
  for (let i = 1; i <= 28; i++) {
    await expect(getTitles(page)).toHaveCount(i === 28 ? 1 : 12)
    titles.push(...(await getTitles(page).allTextContents()))
    if (i < 28) await click(page, 'Next page')
  }
  expect(new Set(titles).size).toBe(325)
  expect(titles).toEqual(seeds.map((p) => p.title))
  await click(page, 'Page 1')
  await click(page, 'Bookmark Study Spot Finder')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Bookmark Study Spot Finder' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  for (const c of categories) {
    await click(page, 'Show all categories')
    await click(page.getByRole('dialog'), c + ' 25')
    await count(page, 25)
  }
  await click(page, 'Clear filters')
  await page.getByLabel('Search projects').fill('  sKetCH   SEARCH  ')
  await count(page, 1)
  await page.getByLabel('Search projects').fill('zzzzzzzzzz')
  await count(page, 0)
  await click(page, 'Clear filters')
  await click(page, 'Filters')
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Category').selectOption('Web Apps')
  await dialog.getByLabel('Difficulty').selectOption('Beginner')
  await dialog.getByLabel('Contribution type').selectOption('Coding')
  await dialog.getByLabel('Estimated time').selectOption('Up to 8 hours')
  await click(page, 'Apply filters')
  await expect(getTitles(page)).toHaveText(
    results(
      seeds,
      { ...defaults, category: 'Web Apps', role: 'Coding', level: 'Beginner', time: 'Up to 8 hours' },
      [],
    ).map((p) => p.title),
  )
  await click(page, 'Clear filters')
  for (const sort of ['Title A–Z', 'Title Z–A', 'Shortest first', 'Longest first', 'Easiest first']) {
    await page.getByLabel('Sort ideas').selectOption(sort)
    await expect(getTitles(page)).toHaveText(
      results(seeds, { ...defaults, sort }, [])
        .slice(0, 12)
        .map((p) => p.title),
    )
  }
})
test('Old saved projects keep names, task indices and evidence', async ({ page }) => {
  const key = 'campus-project-hub.v1'
  const fixture = {
    name: 'Lee',
    records: {
      sprint: {
        selected: 1,
        updated: 123,
        tasks: {
          0: { note: 'Old note', link: '', done: true },
          1: { note: 'Draft', link: 'https://example.org/old', done: false },
        },
      },
    },
  }
  await page.evaluate(({ key, fixture }) => localStorage.setItem(key, JSON.stringify(fixture)), {
    key,
    fixture,
  })
  await page.reload()
  await count(page, 325)
  await page.getByRole('link', { name: 'My Projects' }).click()
  await click(page, 'Resume Focus Sprint Timer')
  await expect(page.getByText('1 of 6 tasks')).toBeVisible()
  await expect(page.getByLabel('Work note')).toHaveValue('Draft')
  await expect(page.getByLabel('Proof link')).toHaveValue('https://example.org/old')
  await click(page, 'Sketch the timer screen')
  await expect(page.getByLabel('Work note')).toHaveValue('Old note')
  await page.reload()
  await expect(page.getByLabel('Work note')).toHaveValue('Old note')
})
test('Start and complete a catalog idea with proof', async ({ page }) => {
  await page.getByRole('link', { name: 'Study Spot Finder' }).click()
  await expect(page.locator('.detailSide li')).toHaveCount(3)
  await click(page, 'Start project')
  await click(page, 'Mark complete')
  await expect(page.getByRole('alert')).toBeVisible()
  await page.getByLabel('Work note').fill('Surveyed six desks')
  await click(page, 'Mark complete')
  await click(page, 'Next task')
  await page.getByLabel('Proof link', { exact: true }).fill('https://example.org/prototype')
  await page.reload()
  await expect(page.getByLabel('Proof link', { exact: true })).toHaveValue(
    'https://example.org/prototype',
  )
  await click(page, 'Mark complete')
  await click(page, 'Next task')
  await page.getByLabel('Work note').fill('Checked evening results')
  await click(page, 'Mark complete')
  await expect(page.getByText('Project complete!')).toBeVisible()
  await page.getByRole('link', { name: 'Dashboard' }).click()
  await expect(page.getByRole('heading', { name: 'Continue Building' })).toHaveCount(0)
})

test('Add, preview, edit and persist a local idea on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 844 })
  const fits = async () =>
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.querySelectorAll('dialog,.editContent')].every(
            (el) => el.scrollWidth <= el.clientWidth + 1,
          ),
      ),
    ).toBe(true)
  await fits()
  await click(page, 'Filters')
  await page.getByRole('dialog').getByLabel('Category').selectOption('Accessibility')
  await click(page, 'Apply filters')
  await count(page, 25)
  await fits()
  await click(page, 'Add a Project')
  await click(page, 'Continue')
  await expect(page.locator('[name=title]')).toBeFocused()
  await fits()
  await capture(page, 'form')
  const fill = (key, value) => page.locator('[name=' + key + ']').fill(value)
  await fill('title', 'Split Shelf')
  await fill('problem', 'Clubs need to divide display racks fairly.')
  await fill('outcome', 'A floor layout with balanced rack space.')
  await expect(page.getByText('Similar ideas found')).toBeVisible()
  await click(page, 'Continue')
  await fill('skills', 'Design, Python')
  await fill('first', 'Measure display rack widths')
  await page.locator('[name=category]').selectOption('Campus Life')
  await page.locator('[name=level]').selectOption('Intermediate')

  await click(page, 'Preview idea')
  await expect(page.getByRole('dialog')).toContainText('Similar ideas found')
  await fits()
  await capture(page, 'preview')
  await click(page, 'Edit idea')
  await fill('title', 'Split Shelf Expo')
  await click(page, 'Continue')
  await click(page, 'Preview idea')
  await click(page, 'Save on this device')
  await expect(page.locator('h1')).toHaveText('Split Shelf Expo')
  await expect(page.locator('.detailCopy .local')).toContainText('Saved on this device only')
  await fits()
  await capture(page, 'localDetail')
  await page.getByRole('link', { name: 'All Projects', exact: true }).filter({ visible: true }).click()
  await count(page, 326)
  await page.reload()
  await expect(page.getByText('Submitted on this device', { exact: false })).toBeVisible()
  await click(page, 'Start project Split Shelf Expo')
  await page.getByLabel('Work note').fill('Three racks measured')
  await click(page, 'Mark complete')
  await click(page, 'Open navigation')
  await page.locator('nav').getByText('My Projects').click()
  await click(page, 'My submissions')
  await click(page, 'Edit')
  await fill('title', 'Expo Rack Divider')
  await click(page, 'Continue')
  await click(page, 'Preview idea')
  await click(page, 'Save changes')
  await expect(page.locator('h1')).toHaveText('Expo Rack Divider')
  await page.reload()
  await page.getByRole('link', { name: 'All Projects', exact: true }).filter({ visible: true }).click()
  await count(page, 326)
  await expect(getTitles(page).first()).toHaveText('Expo Rack Divider')
  await page.getByRole('button', { name: 'Filters', exact: true }).click()
  await page.getByLabel('Collection').selectOption('Catalog ideas')
  await click(page, 'Apply filters')
  await count(page, 325)
  await click(page, 'Clear filters')
  await click(page, 'Resume Expo Rack Divider')
  await click(page, 'Milestones')
  await click(page, 'Measure display rack widths')
  await expect(page.getByLabel('Work note')).toHaveValue('Three racks measured')
  await expect(page.getByText('1 of 3 tasks')).toBeVisible()
  await fits()
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), submissionKey)
  expect(saved).toHaveLength(1)
  expect(saved[0].title).toBe('Expo Rack Divider')
})
test('Keyboard navigation and responsive widths', async ({ page }) => {
  await page.keyboard.press('/')
  await expect(page.getByLabel('Search projects')).toBeFocused()
  await page.keyboard.press('Tab')
  const filters = page.getByRole('button', { name: 'Filters', exact: true })
  await expect(filters).toBeFocused()
  expect(await filters.evaluate((el) => parseFloat(getComputedStyle(el).outlineWidth))).toBeGreaterThan(
    1,
  )
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  for (const width of [
    320, 360, 375, 390, 393, 412, 540, 650, 652, 730, 790, 800, 900, 1000, 1001, 1100, 1190, 1280, 1321,
    1440, 1920,
  ]) {
    await page.setViewportSize({ width, height: 820 })
    const fits = await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll('.categoryBar button,.ideaBase,.toolRow,.results')].every(
          (el) => el.scrollWidth <= el.clientWidth + 1,
        ),
    )
    expect(fits, 'No horizontal overflow at ' + width + 'px').toBe(true)
  }
})

const fits = async (page) => {
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [
          ...document.querySelectorAll('dialog,.drawerBody,.task,.projectCard,.cardActions,.results'),
        ].every((el) => el.scrollWidth <= el.clientWidth + 1),
    ),
  ).toBe(true)
}
for (const width of [375, 768, 1440])
  test('Design to evidence and resume at ' + width + 'px', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.setViewportSize({ width, height: 860 })
    await page.goto('/')
    await expect(page.locator('.hero')).toBeVisible()
    await expect(page.getByText('Continue Building')).toHaveCount(0)
    await fits(page)
    await page.getByRole('tab', { name: 'Design' }).click()
    await click(page, 'See matching projects')
    await expect(page.locator('.sky, .vanta-canvas')).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Remove Design' })).toBeVisible()
    await count(page, seeds.filter((p) => p.types.includes('Design')).length)
    await fits(page)
    await click(page, 'List view')
    await expect(page.locator('.cards.list')).toBeVisible()
    await fits(page)
    await capture(page, 'list' + width)
    await click(page, 'Grid view')
    await click(page, 'Quick Preview Split Shelf')
    const dialog = page.getByRole('dialog', { name: 'Quick Preview' })
    await expect(dialog).toContainText('How you can contribute')
    await expect(dialog).toContainText('List ten shared staples')
    await fits(page)
    if (width === 375) expect((await dialog.boundingBox()).width).toBeCloseTo(375, 1)
    await capture(page, 'quick' + width)
    await click(dialog, 'Start project')
    await page.getByLabel('Proof link', { exact: true }).fill('https://example.org/design')
    await expect(page.getByText('Saved locally')).toBeVisible()
    await click(page, 'Mark complete')
    await expect(page.getByText('1 of 3 tasks')).toBeVisible()
    await expect(page.locator('.nextUp')).toContainText('Build claim and restock actions')
    await fits(page)
    await capture(page, 'workspace' + width)
    await page.reload()
    await expect(page.getByLabel('Proof link', { exact: true })).toHaveValue(
      'https://example.org/design',
    )
    await expect(page.getByRole('link', { name: 'Open link' })).toHaveAttribute(
      'href',
      'https://example.org/design',
    )
    await expect(page.getByText('1 of 3 tasks')).toBeVisible()
    if (width <= 768) await click(page, 'Milestones')
    await click(page, 'Build claim and restock actions')
    await page.getByLabel('Work note').fill('Prepared initial wireframes')
    await page.locator('.brand').click()
    await expect(page.getByText('Continue Building')).toBeVisible()
    await fits(page)
    await click(page, 'Resume')
    await expect(page.getByLabel('Work note')).toHaveValue('Prepared initial wireframes')
    expect(errors).toEqual([])
  })
test('Globe, motion preference, WebGL fallback, navigation and featured visibility', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('.sky')).toHaveAttribute('data-mode', 'webgl', { timeout: 10000 })
  await expect(page.locator('.vanta-canvas')).toHaveCount(1)
  const x = await page.evaluate(() => window.VANTA.current.camera.tx)
  const globe = await page.locator('.globeHost').boundingBox()
  await page.mouse.move(globe.x + globe.width * 0.64, globe.y + globe.height / 2)
  await expect.poll(() => page.evaluate(() => window.VANTA.current.camera.tx)).not.toBe(x)
  await click(page, 'Explore Projects')
  await expect(page.locator('.featured')).toBeVisible()
  await expect(page.locator('.vanta-canvas')).toHaveCount(0)
  expect(await page.evaluate(() => window.VANTA.current === null)).toBe(true)
  await page.getByLabel('Search projects').fill('museum')
  await expect(page.locator('.featured')).toHaveCount(0)
  await page.locator('.brand').click()
  await expect(page.locator('.vanta-canvas')).toHaveCount(1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.staticGlobe')).toBeVisible()
  await expect(page.locator('.vanta-canvas')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('.vanta-canvas')).toHaveCount(1)
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : get.call(this, type, ...args)
    }
  })
  await page.reload()
  await expect(page.locator('.staticGlobe')).toBeVisible()
  await expect(page.locator('.vanta-canvas')).toHaveCount(0)
  await click(page, 'Add a Project')
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('Dashboard keyboard choices, guide and reduced motion', async ({ page }) => {
  await page.goto('/')
  const selected = page.locator('[role=tab][aria-selected=true]')
  await selected.focus()
  await page.keyboard.press('ArrowRight')
  await expect(selected).toHaveAccessibleName('Design')
  await page.keyboard.press('ArrowDown')
  await expect(selected).toHaveAccessibleName('Test')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('tabpanel')).toContainText('Test a sign-up form')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'See matching projects' })).toBeFocused()
  const dots = page.locator('.dashes button')
  await dots.nth(3).focus()
  await page.keyboard.press('Enter')
  await expect(dots.nth(3)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.guideStep[aria-hidden=false]')).toContainText('Save your proof')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.guideStep[aria-hidden=false]')).toHaveCount(5)
  await expect(page.locator('.guideStage')).toHaveCSS('position', 'static')
  await expect(page.locator('.wordTrack')).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('.taskIntro')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.staticGlobe')).toBeVisible()
  await page.keyboard.press('Home')
  await selected.focus()
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Remove Research' })).toBeVisible()
})
test.describe('Touch dashboard', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  test('Select, replay, switch and filter', async ({ page }) => {
    await page.goto('/')
    await fits(page)
    for (const name of ['Design', 'Design', 'Test', 'Research', 'Code']) {
      await page.getByRole('tab', { name }).tap()
      await expect(page.getByRole('tabpanel', { name })).toBeVisible()
      await fits(page)
    }
    await page.getByRole('button', { name: 'See matching projects' }).tap()
    await count(page, seeds.filter((p) => p.types.includes('Coding')).length)
  })
})
for (const width of [390, 1440]) {
  test.describe('Explore at ' + width + 'px', () => {
    test.use({
      viewport: { width, height: width === 390 ? 844 : 940 },
      hasTouch: width === 390,
      isMobile: width === 390,
    })
    test('Step 5 to AI/ML, next, preview, Back, workspace and resume', async ({ page }) => {
      const act = (el) => (width === 390 ? el.tap() : el.click())
      const button = (name) => page.getByRole('button', { name, exact: true })
      await page.goto('/')
      await page.locator('.dashes button').last().click()
      await expect(page.locator('.guideStep[aria-hidden=false]')).toContainText('Step 5')
      await act(page.locator('.guideBrowse'))
      await expect(page.getByRole('heading', { name: 'What do you want to build?' })).toBeVisible()
      await act(button('AI/ML'))
      const title = page.locator('.stageText h2')
      await expect(title).toHaveText('Sketch Search')
      await expect(button('Next project')).toHaveCount(0)
      await expect(button('Previous project')).toHaveCount(0)
      const control = page.getByRole('slider', { name: 'Choose featured project' })
      const box = await control.boundingBox()
      const target = { position: { x: 8 + (box.width - 16) / 24, y: box.height / 2 } }
      if (width === 390) await control.tap(target)
      else await control.click(target)
      await expect(title).toHaveText('Mood Mixer')
      await expect(page.locator('.position')).toHaveText('02 / 25')
      await expect(page.locator('.galleryRow')).toHaveCount(24)
      await expect(page.locator('.galleryList')).not.toContainText('Mood Mixer')
      await fits(page)
      await page.evaluate(() => scrollTo(0, 110))
      const scroll = () => page.evaluate(() => scrollY)
      const y = await scroll()
      const preview = button('Preview project')
      await act(preview)
      const dialog = page.getByRole('dialog')
      await expect(dialog).toContainText('Mood Mixer')
      expect((await dialog.boundingBox()).width).toBe(width === 390 ? 390 : 490)
      await page.goBack()
      await expect(dialog).toHaveCount(0)
      await expect(preview).toBeFocused()
      await expect.poll(scroll).toBe(y)
      await expect(button('AI/ML')).toHaveAttribute('aria-pressed', 'true')
      await expect(title).toHaveText('Mood Mixer')
      await expect(page.locator('.position')).toHaveText('02 / 25')
      await act(preview)
      await act(button('Back'))
      await expect(preview).toBeFocused()
      await expect.poll(scroll).toBe(y)
      const row = page.locator('.galleryRow').nth(6)
      await row.evaluate((n) => n.scrollIntoView({ block: 'center' }))
      const listY = await scroll()
      await act(row)
      await expect(dialog).toBeVisible()
      await page.goBack()
      await expect(row).toBeFocused()
      await expect.poll(scroll).toBe(listY)
      await expect(title).toHaveText('Mood Mixer')
      await act(button('Games'))
      await expect(title).toHaveText('Lantern Harbor')
      await act(preview)
      const records = () =>
        page.evaluate(() => JSON.parse(localStorage.getItem('campus-project-hub.v1')).records)
      expect(await records()).toEqual({})
      await page.getByRole('button', { name: 'Start project' }).evaluate((n) => {
        n.click()
        n.click()
      })
      await expect(page.getByLabel('Work note')).toBeVisible()
      expect(Object.keys(await records())).toEqual(['idea-lantern-harbor'])
      await page.getByLabel('Work note').fill('Tested signal timing')
      await page.goBack()
      await expect(button('Games')).toHaveAttribute('aria-pressed', 'true')
      await act(preview)
      await click(page, 'Resume')
      await expect(page.getByLabel('Work note')).toHaveValue('Tested signal timing')
      await fits(page)
    })
  })
}

test('Explore keyboard, categories, switching and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#/explore')
  const rail = page.locator('.categoryRail button')
  await rail.first().focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(page.locator('.stageText h2')).toHaveText('Trail Echo')
  await expect(page.locator('.stageText > div')).toHaveCSS('opacity', '1')
  expect(
    await page.locator('.galleryBand').evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
  await page.locator('.showcase').focus()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.position')).toHaveText('25 / 25')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.position')).toHaveText('01 / 25')
  await page.getByRole('button', { name: 'Preview project' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Preview project' })).toBeFocused()
  await click(page, 'All categories')
  const menu = page.locator('#galleryCategories')
  for (const c of categories) {
    const group = seeds.filter((p) => p.category === c)
    await expect(menu.locator('button').filter({ hasText: c }).locator('span')).toHaveText(
      String(group.length),
    )
  }
  await menu.locator('button').filter({ hasText: 'Social Impact' }).click()
  await expect(page.locator('.stageText h2')).toHaveText('Skill Circle')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await rail.evaluateAll((nodes) => {
    for (const el of nodes.slice(0, 4)) el.click()
  })
  await expect(page.locator('.stageText h2')).toHaveText('Lantern Harbor')
  await click(page, 'All categories')
  await menu.getByText('Surprise me').click()
  await expect(page.locator('.position')).toHaveText('01 / 03')
  await expect(page.locator('.rowMeta')).toHaveText([/Beginner/, /Beginner/])
  await page.getByRole('link', { name: 'Browse full catalog' }).click()
  await count(page, 325)
})
test('Explore follows mouse sweeps without clicks or dragging', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 940 })
  await page.goto('/#/explore')
  await click(page, 'AI/ML')
  const title = page.locator('.stageText h2')
  await expect(title).toHaveText('Sketch Search')
  const box = await page.locator('.reel').boundingBox()
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2
  const move = (left, top, steps = 12) => page.mouse.move(x + left, y + top, { steps })
  await move(-250, 0, 1)
  await move(-230, 8)
  await move(-250, 100)
  await move(-250, 0)
  await expect(title).toHaveText('Sketch Search')
  await move(22, 0, 14)
  await page.waitForTimeout(330)
  await move(18, 0, 1)
  await move(290, 0, 14)
  await expect(title).toHaveText('Mood Mixer')
  await page.waitForTimeout(850)
  await expect(title).toHaveText('Mood Mixer')
  await move(-120, 0, 15)
  await expect(title).toHaveText('Sketch Search')
  await page.mouse.down()
  await move(250, 0)
  await page.mouse.up()
  await expect(title).toHaveText('Sketch Search')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await move(200, 0, 1)
  await move(350, 0)
  await expect(title).toHaveText('Mood Mixer')
  await expect(page.locator('.position')).toHaveText('02 / 25')
  await expect(page.locator('.stageText > div')).toHaveCSS('opacity', '1')
})

for (const width of [1440, 390]) {
  test('Placement intro opens and reverses with scrolling at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    await page.goto('/')
    const lid = page.locator('.macLid')
    await expect(page.getByRole('heading', { name: 'Build your placement portfolio.' })).toBeVisible()
    await expect(page.locator('.macStats')).toContainText(seeds.length + ' project ideas')
    await expect(page.getByRole('button', { name: 'Explore Projects' })).toBeInViewport()
    const start = await lid.boundingBox()
    const scrollTo = (y) => page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    await scrollTo(width === 390 ? 285 : 460)
    await expect.poll(async () => (await lid.boundingBox()).height).toBeGreaterThan(start.height * 2)
    await expect(page.locator('.macDeck')).toHaveCSS('opacity', '0')
    const opened = await lid.boundingBox()
    expect(opened.x).toBeGreaterThanOrEqual(0)
    expect(opened.x + opened.width).toBeLessThanOrEqual(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await scrollTo(0)
    await expect.poll(async () => (await lid.boundingBox()).height).toBeCloseTo(start.height, 0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(lid).toHaveCSS('transform', 'none')
    await expect(page.locator('.macDeck')).toBeHidden()
    await scrollTo(200)
    await expect(lid).toHaveCSS('transform', 'none')
  })
}

test('Closing typewriter stays in place, supports reduced motion and links to Explore', async ({
  page,
}) => {
  await page.goto('/')
  const heading = page.getByRole('heading', { name: 'What will you demo at your next interview?' })
  const link = page.getByRole('link', { name: 'Find a project' })
  await expect(heading.locator('.glyph').first()).toHaveCSS('opacity', '0')
  await page.keyboard.press('End')
  await expect(heading.locator('.glyph').first()).toHaveCSS('opacity', '1')
  const y = (await link.boundingBox()).y
  await expect(heading.locator('.glyph').last()).toHaveCSS('opacity', '1')
  expect((await link.boundingBox()).y).toBeCloseTo(y, 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(heading.locator('.glyph')).toHaveCount(0)
  await expect(heading).toContainText('at your next interview?')
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.stageText h2')).toBeVisible()
})
