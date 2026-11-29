import { defineConfig, devices } from '@playwright/test'

const PORT = 5208
// Set LIVE_URL (e.g. https://toptierwebsites.ca/pressure-washing/) to test a deployed site instead of a local build.
const LIVE_URL = process.env.LIVE_URL

// Every browser engine at three window sizes: 3 × 3 = 9 projects.
const sizes = {
  desktop: { viewport: { width: 1440, height: 900 } },
  tablet: { viewport: { width: 820, height: 1180 } },
  mobile: { viewport: { width: 390, height: 844 } },
}
const engines = {
  chromium: devices['Desktop Chrome'],
  firefox: devices['Desktop Firefox'],
  webkit: devices['Desktop Safari'],
}

const projects = []
for (const [engine, device] of Object.entries(engines)) {
  for (const [size, opts] of Object.entries(sizes)) {
    const touch = size !== 'desktop'
    projects.push({
      name: `${engine}-${size}`,
      use: {
        ...device,
        ...opts,
        deviceScaleFactor: 1,
        // Firefox does not support isMobile; touch emulation works on all three.
        hasTouch: touch,
        isMobile: touch && engine !== 'firefox',
      },
    })
  }
}

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 3,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: { baseURL: LIVE_URL || `http://localhost:${PORT}/pressure-washing/`, trace: 'retain-on-failure' },
  projects,
  webServer: LIVE_URL
    ? undefined
    : {
        command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
        url: `http://localhost:${PORT}/pressure-washing/`,
        reuseExistingServer: false,
        timeout: 60_000,
      },
})
