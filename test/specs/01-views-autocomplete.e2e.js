import assert from 'node:assert/strict';
import { APP_PACKAGE, byText, byResourceId, scrollToText, restartApp, openMenuItem } from '../helpers/navigation.js';

const FIELD_ID = `${APP_PACKAGE}:id/edit`;

// Завдання: отримати доступ до текстового поля Views → Auto Complete → Screen Top
// кількома стратегіями пошуку, ввести назву країни й перевірити її через assert.
describe('API Demos: Views → Auto Complete → Screen Top', () => {
  describe('стратегії пошуку пункту «Views» у головному меню', () => {
    const strategies = {
      'Accessibility ID': '~Views',
      'UiSelector (text)': byText('Views'),
      'XPath (text)': '//android.widget.TextView[@text="Views"]',
    };

    beforeEach(async () => {
      await restartApp();
    });

    Object.entries(strategies).forEach(([name, selector]) => {
      it(`пункт відкривається за стратегією «${name}»`, async () => {
        await $(selector).click();

        const autoComplete = await $(scrollToText('Auto Complete'));
        await expect(autoComplete).toBeDisplayed();
      });
    });
  });

  describe('текстове поле Screen Top', () => {
    beforeEach(async () => {
      await restartApp();
      await $('~Views').click(); // Accessibility ID
      await openMenuItem('Auto Complete'); // UiSelector (text) або UiScrollable
      await openMenuItem('1. Screen Top');
    });

    const fieldStrategies = {
      'Resource ID (UiSelector)': byResourceId(FIELD_ID),
      'XPath (resource-id)': `//*[@resource-id="${FIELD_ID}"]`,
      'Class name (UiSelector)': 'android=new UiSelector().className("android.widget.AutoCompleteTextView")',
      'Class name (WebdriverIO)': 'android.widget.AutoCompleteTextView',
    };

    Object.entries(fieldStrategies).forEach(([name, selector]) => {
      it(`поле знаходиться за стратегією «${name}»`, async () => {
        const field = await $(selector);

        await expect(field).toBeDisplayed();
        assert.equal(await field.getAttribute('resource-id'), FIELD_ID);
      });
    });

    ['Ukraine', 'Poland', 'Germany'].forEach((country) => {
      it(`вводить назву країни «${country}» і перевіряє її assert-ом`, async () => {
        const field = await $(byResourceId(FIELD_ID));

        await field.setValue(country);

        const actual = await field.getText();
        assert.strictEqual(actual, country);
      });
    });
  });
});
