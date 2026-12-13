import { test, expect } from '@playwright/test';

async function signIn(page) {
  await page.getByLabel('Логин').fill('iskra');
  await page.getByLabel('Пароль').fill('iskra2026');
  await page.getByRole('button', { name: 'Войти' }).click();
  await expect(page.getByRole('heading', { name: 'Мои идеи' })).toBeVisible();
}

test('idea and status persist across reload and appear in Inspiration', async ({ page }) => {
  await page.goto('/iskra-app/');
  await expect(page).toHaveTitle(/Искра/);
  await signIn(page);

  const title = `E2E идея ${Date.now()}`;
  await page.getByRole('button', { name: 'Добавить идею', exact: true }).first().click();
  await page.getByLabel('Название').fill(title);
  await page.getByRole('button', { name: 'Сохранить' }).click();

  const idea = page.locator('article.idea-card').filter({ has: page.getByRole('heading', { name: title }) });
  await expect(idea).toBeVisible();
  await idea.getByRole('button', { name: /Статус идеи/ }).click();
  await page.getByRole('menuitem', { name: 'Хочу реализовать' }).click();
  await expect(idea).toHaveAttribute('data-status', 'planned');

  await page.reload();
  const restoredIdea = page.locator('article.idea-card').filter({ has: page.getByRole('heading', { name: title }) });
  await expect(restoredIdea).toBeVisible();
  await expect(restoredIdea).toHaveAttribute('data-status', 'planned');
  await expect(restoredIdea.getByRole('button', { name: /Хочу реализовать/ })).toBeVisible();

  await page.getByRole('button', { name: 'Вдохновение' }).click();
  await page.getByRole('button', { name: 'Вдохнови меня' }).click();
  const savedInspiration = page.locator('article.idea-card').filter({ has: page.getByRole('heading', { name: title }) });
  await expect(savedInspiration).toBeVisible();
  await expect(savedInspiration).toHaveAttribute('data-status', 'planned');
});

test('blank idea title does not create a record', async ({ page }) => {
  await page.goto('/iskra-app/');
  await signIn(page);
  await page.getByRole('button', { name: 'Добавить идею', exact: true }).first().click();
  await page.getByLabel('Название').fill('   ');
  await page.getByRole('button', { name: 'Сохранить' }).click();
  await expect(page.getByText('Введите название идеи')).toBeVisible();
  await expect(page.locator('article.idea-card')).toHaveCount(0);
  await expect(page.getByRole('dialog')).toBeVisible();
});
