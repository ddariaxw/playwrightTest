import { test, expect } from '@playwright/test';

test('tysha.site test', async ({ page }) => {
  await page.goto('https://www.Tysha.site/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Тиша/);

  await page.waitForTimeout(1000); 

  await page.locator('#menu-item-131').getByRole('link', { name: 'Каталог' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: 'Література іноземними мовами Література іноземними мовами' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: 'Skin in the Game: Hidden Asymmetries in Daily Life', exact: true }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'В кошик' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: '1', exact: true }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: 'Оформити Підписку', exact: true }).click();
 
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Ваше ім’я та прізвище Ваше ім’я та прізвище' }).fill('fake_username');

  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Номер телефону Номер телефону' }).fill('148382');

  await page.waitForTimeout(1000);

  await page.getByLabel('Термін підписки').click();

  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'E-mail' }).fill('aaaa');

  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Промокод' }).fill('29393884');

  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Оформити підписку' }).click();

  await page.waitForTimeout(1000); 

});  

