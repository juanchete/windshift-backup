import { chromium } from 'playwright'
import { mkdir, readdir } from 'fs/promises'
import { join } from 'path'
import PDFDocument from 'pdfkit'
import { createWriteStream } from 'fs'

interface IScreenshotConfig {
  name: string
  url: string
  fullPage?: boolean
  waitFor?: string
  scrollSections?: boolean
  triggerAnimations?: boolean
  captureHorizontalPanels?: boolean
}

interface IViewport {
  name: string
  width: number
  height: number
}

const viewports: IViewport[] = [
  { name: 'desktop', width: 1920, height: 1080 }
]

const pages: IScreenshotConfig[] = [
  {
    name: 'landing-page',
    url: 'http://localhost:8080',
    fullPage: true,
    captureHorizontalPanels: true
  },
  {
    name: 'about',
    url: 'http://localhost:8080/about',
    fullPage: true,
    captureHorizontalPanels: true
  },
  {
    name: 'customers',
    url: 'http://localhost:8080/customers',
    fullPage: true,
    captureHorizontalPanels: true
  },
  {
    name: 'investors',
    url: 'http://localhost:8080/investors',
    fullPage: true,
    captureHorizontalPanels: true
  },
  {
    name: 'contact',
    url: 'http://localhost:8080/contact',
    fullPage: true
  },
  {
    name: 'pricing',
    url: 'http://localhost:8080/pricing',
    fullPage: true
  },
  {
    name: 'security',
    url: 'http://localhost:8080/security',
    fullPage: true
  }
]

async function generatePDF(screenshotsDir: string) {
  console.log(`\n📄 Generating PDF from screenshots...`)

  const files = await readdir(screenshotsDir)
  const pngFiles = files
    .filter(file => file.endsWith('.png') && file.includes('desktop'))
    .sort((a, b) => {
      const pageOrder = ['landing-page', 'about', 'customers', 'investors', 'contact', 'pricing', 'security']

      const getPageIndex = (filename: string) => {
        const pageName = filename.split('-desktop')[0]
        return pageOrder.indexOf(pageName)
      }

      const aIndex = getPageIndex(a)
      const bIndex = getPageIndex(b)

      if (aIndex !== bIndex) return aIndex - bIndex

      if (a.includes('scroll') && b.includes('scroll')) {
        const aScroll = parseInt(a.match(/scroll-(\d+)/)?.[1] || '0')
        const bScroll = parseInt(b.match(/scroll-(\d+)/)?.[1] || '0')
        return aScroll - bScroll
      }

      if (a.includes('scroll')) return -1
      if (b.includes('scroll')) return 1

      return 0
    })

  if (pngFiles.length === 0) {
    console.log(`⚠️  No screenshots found to generate PDF`)
    return
  }

  const pdfPath = join(screenshotsDir, 'website-screenshots.pdf')
  const doc = new PDFDocument({
    size: [1920, 1080],
    margins: { top: 0, bottom: 0, left: 0, right: 0 }
  })

  const stream = createWriteStream(pdfPath)
  doc.pipe(stream)

  for (let i = 0; i < pngFiles.length; i++) {
    const file = pngFiles[i]
    const imagePath = join(screenshotsDir, file)

    console.log(`  → Adding: ${file}`)

    if (i > 0) {
      doc.addPage({ size: [1920, 1080], margins: { top: 0, bottom: 0, left: 0, right: 0 } })
    }

    doc.image(imagePath, 0, 0, { width: 1920 })
  }

  doc.end()

  await new Promise<void>((resolve) => stream.on('finish', () => resolve()))

  console.log(`✅ PDF generated: ${pdfPath}`)
  console.log(`📊 Total pages: ${pngFiles.length}`)
}

async function takeScreenshots() {
  const screenshotsDir = join(process.cwd(), 'screenshots')
  await mkdir(screenshotsDir, { recursive: true })

  const browser = await chromium.launch()

  try {
    for (const viewport of viewports) {
      console.log(`\n📸 Taking ${viewport.name} screenshots...`)

      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height }
      })

      const page = await context.newPage()

      for (const pageConfig of pages) {
        try {
          console.log(`  → ${pageConfig.name}`)

          await page.goto(pageConfig.url, { waitUntil: 'networkidle' })
          await page.waitForTimeout(1500)

          if (pageConfig.captureHorizontalPanels) {
            console.log(`     🔄 Capturing horizontal scroll panels...`)

            const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight)
            const viewportHeight = viewport.height

            const scrollSteps = Math.ceil(scrollHeight / (viewportHeight / 2))

            for (let step = 0; step <= scrollSteps; step++) {
              const scrollY = Math.min(step * (viewportHeight / 2), scrollHeight - viewportHeight)

              await page.evaluate((y) => {
                window.scrollTo(0, y)
              }, scrollY)

              await page.waitForTimeout(800)

              const filename = `${pageConfig.name}-${viewport.name}-scroll-${step}.png`
              const filepath = join(screenshotsDir, filename)

              await page.screenshot({
                path: filepath,
                fullPage: false
              })

              console.log(`     ✅ Saved panel ${step + 1}/${scrollSteps + 1}: ${filename}`)
            }

            await page.evaluate(() => window.scrollTo(0, 0))
          } else {
            const filename = `${pageConfig.name}-${viewport.name}.png`
            const filepath = join(screenshotsDir, filename)

            await page.waitForTimeout(500)

            await page.screenshot({
              path: filepath,
              fullPage: pageConfig.fullPage ?? false
            })

            console.log(`     ✅ Saved: ${filename}`)
          }
        } catch (error) {
          console.error(`     ❌ Failed to screenshot ${pageConfig.name}:`, error)
        }
      }

      await context.close()
    }

    console.log(`\n✅ All screenshots saved to: ${screenshotsDir}`)

    await generatePDF(screenshotsDir)
  } finally {
    await browser.close()
  }
}

takeScreenshots().catch(console.error)
