const lighthouse = require('lighthouse')
const chromeLauncher = require('chrome-launcher')
const fs = require('fs')
const path = require('path')

// Configuration
const config = {
  urls: [
    'http://localhost:3000', // Home
    'http://localhost:3000/os', // OS List
    'http://localhost:3000/inventory', // Inventory
    'http://localhost:3000/dashboard', // Dashboard
  ],
  thresholds: {
    performance: 92,
    accessibility: 92,
    bestPractices: 92,
    seo: 92,
  },
  outputDir: './lighthouse-reports',
  chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'],
}

// Lighthouse configuration
const lighthouseConfig = {
  extends: 'lighthouse:default',
  settings: {
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'desktop',
    throttling: {
      rttMs: 40,
      throughputKbps: 10240,
      cpuSlowdownMultiplier: 1,
      requestLatencyMs: 0,
      downloadThroughputKbps: 0,
      uploadThroughputKbps: 0,
    },
    screenEmulation: {
      mobile: false,
      width: 1350,
      height: 940,
      deviceScaleFactor: 1,
      disabled: false,
    },
    emulatedUserAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  },
}

async function runLighthouse(url, chrome) {
  try {
    console.log(`🔍 Running Lighthouse for: ${url}`)

    const runnerResult = await lighthouse(
      url,
      {
        port: chrome.port,
        output: 'json',
        logLevel: 'info',
      },
      lighthouseConfig
    )

    const report = runnerResult.lhr

    // Extract scores
    const scores = {
      performance: Math.round(report.categories.performance.score * 100),
      accessibility: Math.round(report.categories.accessibility.score * 100),
      bestPractices: Math.round(
        report.categories['best-practices'].score * 100
      ),
      seo: Math.round(report.categories.seo.score * 100),
    }

    // Check thresholds
    const failures = []
    Object.entries(scores).forEach(([category, score]) => {
      const threshold = config.thresholds[category]
      if (score < threshold) {
        failures.push(`${category}: ${score} < ${threshold}`)
      }
    })

    // Save report
    const urlName = new URL(url).pathname.replace(/\//g, '_') || 'home'
    const reportPath = path.join(config.outputDir, `lighthouse-${urlName}.json`)

    if (!fs.existsSync(config.outputDir)) {
      fs.mkdirSync(config.outputDir, { recursive: true })
    }

    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2))

    return {
      url,
      scores,
      failures,
      reportPath,
    }
  } catch (error) {
    console.error(`❌ Error running Lighthouse for ${url}:`, error)
    return {
      url,
      error: error.message,
    }
  }
}

async function generateReport(results) {
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      total: results.length,
      passed: results.filter((r) => !r.failures || r.failures.length === 0)
        .length,
      failed: results.filter((r) => r.failures && r.failures.length > 0).length,
    },
    results: results.map((r) => ({
      url: r.url,
      scores: r.scores,
      failures: r.failures || [],
      error: r.error,
    })),
  }

  const reportPath = path.join(config.outputDir, 'lighthouse-summary.json')
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2))

  return report
}

function printResults(results, summary) {
  console.log('\n📊 Lighthouse Results Summary')
  console.log('='.repeat(50))

  results.forEach((result) => {
    if (result.error) {
      console.log(`❌ ${result.url}: ${result.error}`)
      return
    }

    const scores = result.scores
    const failures = result.failures || []

    if (failures.length === 0) {
      console.log(`✅ ${result.url}`)
    } else {
      console.log(`❌ ${result.url}`)
      failures.forEach((failure) => console.log(`   - ${failure}`))
    }

    console.log(`   Performance: ${scores.performance}/100`)
    console.log(`   Accessibility: ${scores.accessibility}/100`)
    console.log(`   Best Practices: ${scores.bestPractices}/100`)
    console.log(`   SEO: ${scores.seo}/100`)
    console.log('')
  })

  console.log('📈 Summary:')
  console.log(`   Total: ${summary.summary.total}`)
  console.log(`   Passed: ${summary.summary.passed}`)
  console.log(`   Failed: ${summary.summary.failed}`)
  console.log(
    `   Success Rate: ${Math.round(
      (summary.summary.passed / summary.summary.total) * 100
    )}%`
  )
}

async function main() {
  console.log('🚀 Starting Lighthouse audit...')
  console.log(`📋 Testing ${config.urls.length} URLs`)
  console.log(`🎯 Thresholds: ${JSON.stringify(config.thresholds)}`)

  // Launch Chrome
  const chrome = await chromeLauncher.launch({
    chromeFlags: config.chromeFlags,
  })

  try {
    // Run Lighthouse for each URL
    const results = []
    for (const url of config.urls) {
      const result = await runLighthouse(url, chrome)
      results.push(result)
    }

    // Generate summary report
    const summary = await generateReport(results)

    // Print results
    printResults(results, summary)

    // Exit with error code if any failures
    const hasFailures = results.some((r) => r.failures && r.failures.length > 0)
    if (hasFailures) {
      console.log('\n❌ Some tests failed. Check the reports for details.')
      process.exit(1)
    } else {
      console.log('\n✅ All tests passed!')
      process.exit(0)
    }
  } finally {
    await chrome.kill()
  }
}

// Run if called directly
if (require.main === module) {
  main().catch((error) => {
    console.error('❌ Lighthouse audit failed:', error)
    process.exit(1)
  })
}

module.exports = {
  runLighthouse,
  generateReport,
  config,
}
