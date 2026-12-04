# appium-wdio-lab5

Лабораторна робота №5. Автоматизація Android-застосунку **API-Demos** засобами
**Appium 2.0** та **WebdriverIO v8** (тестовий фреймворк — Mocha, assert — `node:assert`).

## Що автоматизовано

| Файл | Сценарій |
| --- | --- |
| `test/specs/01-views-autocomplete.e2e.js` | Views → Auto Complete → Screen Top: пошук пункту меню та текстового поля **кількома стратегіями**, введення назви країни, перевірка через `assert` |
| `test/specs/02-main-menu.e2e.js` | Ще два пункти головного меню: **Preference** (Preference dependencies) та **App** (Alert Dialogs) |
| `test/helpers/navigation.js` | Побудова локаторів, перезапуск застосунку, відкриття пунктів меню з прокруткою |

## Попередні вимоги

1. Node.js (LTS), JDK 17.
2. Android Studio: Android SDK, platform-tools, емулятор (AVD) або реальний пристрій з USB debugging.
3. Змінні середовища `ANDROID_HOME` (або `ANDROID_SDK_ROOT`), `JAVA_HOME`; `platform-tools` у `PATH`.
4. Запущений емулятор/підключений пристрій: `adb devices` показує пристрій.
5. APK застосунку API-Demos у `app/ApiDemos-debug.apk` (або шлях у змінній `APP_PATH`).

## Запуск

```bash
npm install
npm run appium:driver     # встановлює драйвер UiAutomator2 для Appium 2
npm test                  # WebdriverIO сам запускає сервер Appium
```

Один файл:

```bash
npx wdio run ./wdio.conf.js --spec test/specs/01-views-autocomplete.e2e.js
```

Змінні середовища: `APP_PATH`, `ANDROID_DEVICE_NAME`, `ANDROID_PLATFORM_VERSION`.
Скриншоти невдалих тестів зберігаються в `screenshots/`.

## Стратегії пошуку елементів

| Стратегія | Приклад |
| --- | --- |
| Accessibility ID | `~Views` |
| UiSelector (text) | `android=new UiSelector().text("Views")` |
| UiSelector (resourceId) | `android=new UiSelector().resourceId("io.appium.android.apis:id/edit")` |
| UiSelector (className) | `android=new UiSelector().className("android.widget.AutoCompleteTextView")` |
| UiScrollable | `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("Auto Complete"))` |
| XPath | `//android.widget.TextView[@text="Views"]` |
| Class name | `android.widget.AutoCompleteTextView` |
