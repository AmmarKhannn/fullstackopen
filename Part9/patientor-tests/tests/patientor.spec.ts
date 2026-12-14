import {test,expect} from '@playwright/test';
test('patient list is visible and patient details can be opened',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Patientor'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Patients'})).toBeVisible();
  await page.getByRole('link',{name:'John McClane'}).click();
  await expect(page.getByRole('heading',{name:'John McClane'})).toBeVisible();
  await expect(page.getByText('Annual health check')).toBeVisible();
});
