import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false,
  },
  env: {
    username: process.env.E2E_USERNAME || '',
    password: process.env.E2E_PASSWORD || '',
  },
})
