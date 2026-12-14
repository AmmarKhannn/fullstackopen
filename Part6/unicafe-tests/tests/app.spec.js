import {test,expect} from '@playwright/test'
test('Unicafe feedback statistics update',async({page})=>{await page.goto('http://127.0.0.1:5173');await page.getByRole('button',{name:'good'}).click();await page.getByRole('button',{name:'bad'}).click();await expect(page.getByText('50.0 %')).toBeVisible();await expect(page.getByText('0.00')).toBeVisible()})
