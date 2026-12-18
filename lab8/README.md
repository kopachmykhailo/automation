# Лабораторна робота №8

## Page Object Model, фікстури та тестові дані

**Варіант:** 8

**Користувач варіанта:** `performance_glitch_user`

Проєкт рефакторить набір для Swag Labs за патерном Page Object Model:

- сторінкові об’єкти: `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`;
- компонентні об’єкти: `Header`, `ProductCard`;
- фікстури комозиції сторінок у `tests/fixtures/index.ts`;
- фабрика клієнта `makeCustomer` на базі Faker;
- фіксоване seed-значення для кожного тесту;
- окремий state-файл і Playwright-проєкт для `performance_glitch_user`;
- входи виконуються через setup-проєкт із `.auth/standard.json` і `.auth/performance-glitch.json`.

## Запуск

Виконайте з папки `lab8`:

```powershell
npm install
npx playwright install chromium
npm test
npm run test:variant8
npm run test:stability
```

## Результат вимірювання рефакторингу

До рефакторингу у вихідному наборі лабораторної №6 поле `Username` згадувалося
у **2** місцях, локатор картки товару `.inventory_item` — у **3** місцях.

Після рефакторингу у файлах тестів немає локаторів. Для змін поля `Username`
потрібна правка лише в `tests/pages/login.page.ts`; для карток товару — лише в
`tests/components/product-card.component.ts` і `tests/pages/inventory.page.ts`.

Перевірка стабільності:

```text
npm run test:stability
47 passed
```
