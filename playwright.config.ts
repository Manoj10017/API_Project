
import { defineConfig, devices } from '@playwright/test';
import { rm } from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({
  path: path.resolve(
    __dirname,
    process.env.ENV_FILE || 'env/.env.DIT'
  )
});

export default defineConfig({

  testDir: './tests',
  testMatch: '**/*.spec.ts',

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // reporter: [
  //   ['html', { outputFolder: 'playwright-report', open: 'never' }],
  //   ['allure-playwright', { resultsDir: 'allure-results' }]
  // ],

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },

  projects: [
    {
      name: 'Setup',
      testMatch: '**/global.setup.ts'
    },
    {
      name: 'API',
      testMatch: '**/api/**/*.spec.ts'
    },
    {
      name: 'chromium',
      testMatch: '**/web/**/*.spec.ts',
      dependencies: ['Setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: path.resolve(
          __dirname, 'playwright', '.auth', 'auth.json'
        )
      }
    },
    {
      name: 'firefox',
      testMatch: '**/web/**/*.spec.ts',
      dependencies: ['Setup'],
      use: {
        ...devices['Desktop Firefox'],
        storageState: path.resolve(
          __dirname, 'playwright', '.auth', 'auth.json'
        )
      }
    },
    {
      name: 'webkit',
      testMatch: '**/web/**/*.spec.ts',
      dependencies: ['Setup'],
      use: {
        ...devices['Desktop Safari'],
        storageState: path.resolve(
          __dirname, 'playwright', '.auth', 'auth.json'
        )
      }
    }
  ]
});
