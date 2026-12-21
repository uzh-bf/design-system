import { expect, test } from '@playwright/test'

test('packed application Recharts composes responsively with DS tooltip and legend', async ({
  page,
}) => {
  await page.goto('/')
  const chart = page.getByTestId('packed-chart')
  const surface = chart.locator('.recharts-surface')
  await expect(surface).toBeVisible()
  const width = (await surface.boundingBox())!.width
  expect(width).toBeGreaterThan(0)
  const legend = chart.locator('.recharts-legend-wrapper')
  await expect(legend).toBeVisible()
  expect((await legend.innerText()).trim().length).toBeGreaterThan(0)
  await expect(chart.locator('.recharts-tooltip-wrapper')).toContainText('0')
  await surface.focus()
  await page.keyboard.press('ArrowRight')
  await expect(chart.locator('.recharts-tooltip-wrapper')).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect
    .poll(async () => (await surface.boundingBox())!.width)
    .toBeLessThan(width)
  expect((await surface.boundingBox())!.height).toBeGreaterThan(0)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
})

test('keyboard tooltip stays active through a compact resize', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  const chart = page.getByTestId('packed-chart')
  const tooltip = chart.locator('.recharts-tooltip-wrapper')
  await expect(tooltip).toContainText('0')
  await chart.locator('.recharts-surface').focus()
  await page.keyboard.press('ArrowRight')
  await expect(tooltip).toContainText('12')
  await expect
    .poll(async () => (await tooltip.boundingBox())!.x)
    .toBeGreaterThan(390)

  await page.setViewportSize({ width: 390, height: 844 })
  // An immediate width check can pass before the active tooltip moves.
  const bounds = await tooltip.evaluate(async (element) => {
    for (let frame = 0; frame < 90; frame++) {
      await new Promise(requestAnimationFrame)
    }
    const { left, right } = element.getBoundingClientRect()
    return { left, right, width: document.documentElement.scrollWidth }
  })
  await expect(tooltip).toBeVisible()
  await expect(tooltip).toContainText('12')
  await testInfo.attach('settled tooltip bounds', {
    body: JSON.stringify(bounds),
    contentType: 'application/json',
  })

  // Recharts 3.8 retains the previous coordinate. Clamping shipped in 3.11.3.
  if (process.env.RECHARTS_VERSION !== '3.8.0') {
    expect(bounds.left).toBeGreaterThanOrEqual(0)
    expect(bounds.right).toBeLessThanOrEqual(390)
    expect(bounds.width).toBeLessThanOrEqual(390)
  }
})
