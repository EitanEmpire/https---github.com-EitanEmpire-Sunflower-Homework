import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  testMatch: ['**/*.ts'],
  reporter: 'html',
  use: {
    baseURL: 'https://demowebshop.tricentis.com/',
    trace: 'retain-on-failure',
    headless: false
  },
});
