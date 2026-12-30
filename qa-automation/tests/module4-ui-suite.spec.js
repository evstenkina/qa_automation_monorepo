import { test, expect } from "@playwright/test";

test.describe("Вхід у Tasteorama", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/auth/login");
  });

  test("успішний вхід переводить на головну сторінку", async ({ page }) => {
    const emailField = page.locator("#email");
    const passwordField = page.locator("#password");
    const submitButton = page.locator('button[type="submit"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill(process.env.TEST_PASSWORD);
    await submitButton.click();

    await expect(page).toHaveURL("/");
  });

  test("неправильний пароль показує помилку і не переводить на головну", async ({
    page,
  }) => {
    const emailField = page.locator("#email");
    const passwordField = page.locator("#password");
    const submitButton = page.locator('button[type="submit"]');
    const wrongPassword = "123456";
    const alertPopup = page.locator('[role="alert"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill(wrongPassword);
    await submitButton.click();

    await expect(page).not.toHaveURL("/");
    await expect(page).toHaveURL("/auth/login");
    await expect(alertPopup).toBeVisible();
    await expect(alertPopup).toHaveText("BadRequestError"); //текст статичний
  });
});

test.describe("Список рецептів", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("перша картка списку рецептів видима", async ({ page }) => {
    const article = page.getByRole("article");
    await expect(article.first()).toBeVisible(); //вибір за позицією законний, бо не треба перевіряти конкретну картку, а тільки те, що перша картка взагалі відобразилась
    const count = await article.count();
    expect(count).toBeGreaterThan(0);
  });

  test("кнопка пагінації стає активна", async ({ page }) => {
    const previosPageButton = page.locator(
      'button[aria-label="previous page"]',  //кнопка має aria-label, але data-testid та id відсутні, тому використовуємо aria-label
    );
    const nextPageButton = page.locator('button[aria-label="next page"]'); //кнопка має aria-label, але data-testid та id відсутні, тому використовуємо aria-label

    await expect (previosPageButton).toBeVisible();
    await expect (previosPageButton).toBeDisabled;

    await nextPageButton.click();
    await expect(previosPageButton).not.toBeDisabled;
  });

  test("кнопка сбросу фільтрів стає активною", async ({ page }) => {
    const resetFiltersButton = page.locator(
      'button[data-testid="Reset filters button"]', //кнопка має testid, який є надійним для тестів
    );
    const filtersButton = page.getByRole("button", { name: "Filters" }); //кнопка має name, але data-testid та id відсутні, тому використовуємо name
    const filterDialog = page.getByRole("dialog"); //унікальна роль, немає інших таких елемнтів 
    const filterDropdown = page.getByTestId("Category dropdown filter"); //кнопка має testid, який є надійним для тестів
    const category = page.getByRole("option", {
      name: "Breakfast",
      exact: true,
    });

    await filtersButton.click();
    await expect(filterDialog).toBeVisible();
    await expect(resetFiltersButton).toBeDisabled();

    await filterDropdown.click();
    await category.click();

    await expect(resetFiltersButton).toBeEnabled();
  });

  test("вибір рецепта за назвою", async ({ page }) => {
    const filtersButton = page.getByRole("button", { name: "Filters", exact: true, }); 
    const filterDialog = page.getByRole("dialog"); 
    const filterDropdown = page.getByTestId("Category dropdown filter"); 
    const category = page.getByRole("option", {
      name: "Breakfast",
      exact: true,
    });
    const closeFilterIcon = page.locator(
  'button:has(use[href="/src/assets/icon/sprite.svg#icon-close-filters"])');
    const selectedRecepy = page.getByRole('article').filter({ hasText: 'Full English Breakfast' })
    const learnMoreButton = selectedRecepy.locator('button', { hasText: 'Learn more' });

    await filtersButton.click();
    await expect(filterDialog).toBeVisible();
    await filterDropdown.click();
    await category.click();
    await closeFilterIcon.click();
    await expect (learnMoreButton).toBeVisible()
    await learnMoreButton.click()
    await expect (page).toHaveURL(/\/recipes\/195$/)
  }); 

});
