// Допоміжні функції для роботи із застосунком API-Demos

export const APP_PACKAGE = 'io.appium.android.apis';

// ---- Рядки-локатори для різних стратегій пошуку елементів ----

// Android UiAutomator: пошук за текстом
export const byText = (text) => `android=new UiSelector().text("${text}")`;

// Android UiAutomator: пошук за resource-id
export const byResourceId = (id) => `android=new UiSelector().resourceId("${id}")`;

// Android UiAutomator: пошук за класом елемента
export const byClass = (className) => `android=new UiSelector().className("${className}")`;

// Android UiAutomator: прокрутка списку до елемента з потрібним текстом
export const scrollToText = (text) =>
  `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${text}"))`;

// ---- Дії ----

// Перезапускає застосунок, щоб кожен тест починався з головного меню
export async function restartApp() {
  await driver.terminateApp(APP_PACKAGE);
  await driver.activateApp(APP_PACKAGE);
}

// Відкриває пункт меню: спочатку шукає його на екрані, а якщо його немає — прокручує список
export async function openMenuItem(text) {
  const visible = await $(byText(text));
  if (await visible.isExisting()) {
    await visible.click();
    return;
  }
  await $(scrollToText(text)).click();
}
