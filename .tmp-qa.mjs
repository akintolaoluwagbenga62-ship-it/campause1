export default async function run(page) {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: '.tmp-shot-hero.png' })
  await page.screenshot({ path: '.tmp-shot-full.png', fullPage: true })
  const info = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.innerText,
    sections: [...document.querySelectorAll('section[id],main > *')].length,
    bodyChars: document.body.innerText.length,
    headerRadius: getComputedStyle(document.querySelector('header')).borderRadius,
  }))
  return info
}
