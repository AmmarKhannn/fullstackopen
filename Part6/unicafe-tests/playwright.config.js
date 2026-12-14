import {defineConfig} from '@playwright/test'
export default defineConfig({testDir:'./tests',use:{headless:true,browserName:'chromium'},reporter:'list',timeout:30000})
