import { test, expect } from '@playwright/test';
import {WidgetPage} from "./widget.page";

test.describe('Uchi.ru widget ', () => {
  let widgetPage: WidgetPage;

  test.beforeEach(async ({page}) => {
    widgetPage = new WidgetPage(page);

    // open uchi.ru main page
    await page.goto('/');

    // close cookies popup
    await page.click('._UCHI_COOKIE__button');
  });

  test('opens', async ({page}) => {
    await widgetPage.openWidget();

    await expect(widgetPage.getWidgetBody()).toBeVisible()
  });

  test('has correct title', async ({ page }) => {
    await widgetPage.openWidget();

    const articles = await widgetPage.getPopularArticlesNth(0);

    await articles.click();

    await widgetPage.clickWriteToUs();

    expect(await widgetPage.getTitle()).toEqual('Связь с поддержкой');
  });

  test('rate the article', async({page}) => {
    await widgetPage.openWidget();

    const articles = await widgetPage.getPopularArticlesNth(2);

    await articles.click();

    await expect(widgetPage.getRateArticles()).toBeVisible()

    const upvoteButton = widgetPage.getRateUpvote();
    await upvoteButton.click();

    await expect(upvoteButton).toHaveClass(/checked/);    
  });
});