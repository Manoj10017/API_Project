
import { defineConfig, devices } from '@playwright/test';
import { rm } from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';

const envFile = ( process.env.SIT || 'DIT').toUpperCase();
dotenv.config({
  path: path.resolve(__dirname, `env/.env.${envFile}`),
})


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
      name: 'chromium',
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
