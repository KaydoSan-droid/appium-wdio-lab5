import fs from 'node:fs';
import path from 'node:path';

// APK застосунку API-Demos: app/ApiDemos-debug.apk або шлях з APP_PATH.
// Якщо файлу немає, використовується вже встановлений на пристрої застосунок io.appium.android.apis.
const APP_PATH = process.env.APP_PATH || path.resolve('app', 'ApiDemos-debug.apk');
const hasApk = fs.existsSync(APP_PATH);
if (!hasApk) {
  console.warn(`[wdio] APK не знайдено (${APP_PATH}). Буде запущено вже встановлений застосунок io.appium.android.apis.`);
}
fs.mkdirSync('screenshots', { recursive: true });

export const config = {
  runner: 'local',
  port: 4723, // Appium 2: базовий шлях «/» (у Appium 1 був /wd/hub)
  path: '/',
  specs: ['./test/specs/**/*.e2e.js'],
  maxInstances: 1,

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
      ...(process.env.ANDROID_PLATFORM_VERSION
        ? { 'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION }
        : {}),
      ...(hasApk ? { 'appium:app': APP_PATH } : {}),
      'appium:appPackage': 'io.appium.android.apis',
      'appium:appActivity': '.ApiDemos',
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    },
  ],

  logLevel: 'info',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,

  // Сервіс сам запускає та зупиняє сервер Appium 2
  services: [['appium', { args: { relaxedSecurity: true }, logPath: './' }]],

  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 180000,
  },

  // Скриншот для кожного невдалого тесту
  afterTest: async function (test, context, { passed }) {
    if (!passed) {
      const name = test.title.replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 60);
      await browser.saveScreenshot(`./screenshots/${name}-${Date.now()}.png`);
    }
  },
};
