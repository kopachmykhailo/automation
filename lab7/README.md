# Лабораторна робота №7

## Складні сценарії взаємодії з інтерфейсом: форми, таблиці, діалоги, файли, вкладки та фрейми

**Варіант:** 8

**Сторінка стенду:** `/key_presses`

**Індивідуальне завдання:** надсилання п’яти різних клавіш і перевірка відповідного повідомлення для кожної.

## Показові приклади

- `tests/forms.spec.ts` — випадний список, прапорці та повзунок.
- `tests/tables.spec.ts` — читання, пошук і сортування таблиці.
- `tests/dialogs.spec.ts` — alert, confirm і prompt.
- `tests/files.spec.ts` — завантаження і вивантаження файлу.
- `tests/tabs-and-frames.spec.ts` — нова вкладка та iframe.
- `tests/dynamic-loading.spec.ts` — очікування динамічного елемента.
- `tests/key-presses-variant8.spec.ts` — індивідуальне завдання варіанта 8.
- `tests/files/upload-sample.txt` — файл для завантаження.

## Запуск

Виконуйте команди з папки `lab7`:

```powershell
Set-Location .\lab7
npm install
npx playwright install chromium
npm test
npm run test:demo
npm run test:variant8
npm run test:ui
```
