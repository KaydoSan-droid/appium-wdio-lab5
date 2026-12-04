import assert from 'node:assert/strict';
import { byText, byClass, byResourceId, restartApp, openMenuItem } from '../helpers/navigation.js';

// Додатково протестовано ще два пункти головного меню: Preference та App
describe('API Demos: головне меню', () => {
  beforeEach(async () => {
    await restartApp();
  });

  it('містить очікувані пункти меню', async () => {
    const items = await $$(byClass('android.widget.TextView'));
    const texts = await Promise.all(items.map((item) => item.getText()));

    for (const expected of ['Animation', 'App', 'Content']) {
      assert.ok(texts.includes(expected), `у меню немає пункту «${expected}»`);
    }
  });

  it('Preference → 3. Preference dependencies: чекбокс WiFi вмикає «WiFi settings»', async () => {
    await openMenuItem('Preference');
    await openMenuItem('3. Preference dependencies');

    const before = await $(byText('WiFi settings'));
    assert.strictEqual(await before.isEnabled(), false, 'до вмикання WiFi пункт має бути вимкнений');

    await $(byResourceId('android:id/checkbox')).click();

    const after = await $(byText('WiFi settings'));
    assert.strictEqual(await after.isEnabled(), true, 'після вмикання WiFi пункт має бути активний');

    await after.click();

    const title = await $(byResourceId('android:id/alertTitle'));
    assert.strictEqual(await title.getText(), 'WiFi settings');

    const input = await $(byResourceId('android:id/edit'));
    await input.setValue('Test_Wifi');
    assert.strictEqual(await input.getText(), 'Test_Wifi');

    await $(byResourceId('android:id/button1')).click(); // OK
    await title.waitForExist({ reverse: true });
  });

  it('App → Alert Dialogs: діалог OK/Cancel відкривається та закривається', async () => {
    await openMenuItem('App');
    await openMenuItem('Alert Dialogs');
    await openMenuItem('OK Cancel dialog with a message');

    const title = await $(byResourceId('android:id/alertTitle'));
    await expect(title).toBeDisplayed();

    await $(byResourceId('android:id/button2')).click(); // Cancel
    await title.waitForExist({ reverse: true });
  });
});
