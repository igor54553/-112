# Інструкція з налаштування системи оплати

## Крок 1: Налаштування WayForPay

1. Зареєструйтеся на https://wayforpay.com/
2. Отримайте ваші дані:
   - `merchantAccount` - номер вашого merchant account
   - `merchantSecretKey` - секретний ключ
3. Відкрийте файл `payment.js`
4. Замініть в рядках 3-4:
   ```javascript
   merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
   merchantSecretKey: 'YOUR_SECRET_KEY',
   ```

## Крок 2: Налаштування Google Apps Script

1. Відкрийте https://script.google.com/
2. Створіть новий проект
3. Скопіюйте весь код з файлу `google-apps-script.js`
4. Замініть `YOUR_EMAIL@gmail.com` на ваш email (рядок 7)
5. Збережіть проект (Ctrl+S або Cmd+S)
6. Натисніть "Розгорнути" > "Нове розгортання"
7. Виберіть тип "Веб-додаток"
8. Встановіть:
   - **Виконання від імені:** Мені
   - **Хто має доступ:** Усі
9. Натисніть "Розгорнути"
10. Скопіюйте URL веб-додатку (виглядає як: `https://script.google.com/macros/s/.../exec`)
11. Відкрийте файл `payment.js`
12. Замініть в рядку 11:
    ```javascript
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
    ```
    на ваш URL

## Крок 3: Налаштування посилань на курси

1. Відкрийте файл `payment.js`
2. Замініть посилання в об'єкті `COURSE_LINKS` (рядки 14-17):
   ```javascript
   const COURSE_LINKS = {
       basic: 'https://your-course-platform.com/basic-course',
       premium: 'https://your-course-platform.com/premium-course'
   };
   ```

## Крок 4: Налаштування сторінки успіху (опціонально)

1. Створіть файл `success.html` в корені проекту
2. Додайте базовий HTML:
   ```html
   <!DOCTYPE html>
   <html lang="uk">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>Оплата успішна</title>
   </head>
   <body>
       <h1>Обробка оплати...</h1>
       <script src="payment.js"></script>
   </body>
   </html>
   ```
3. Або змініть `returnUrl` в `payment.js` на існуючу сторінку

## Крок 5: Додавання CryptoJS для підпису WayForPay

1. Додайте в `index.html` перед закриваючим тегом `</body>`:
   ```html
   <script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js"></script>
   ```

## Крок 6: Тестування

1. Відкрийте сайт
2. Натисніть "Обрати курс" на будь-якому курсі
3. Введіть тестовий email
4. Перевірте, що форма працює коректно
5. Для тестування оплати використовуйте тестові дані WayForPay

## Важливі примітки

- **Безпека:** Не публікуйте `merchantSecretKey` у публічних репозиторіях
- **Тестування:** WayForPay має тестовий режим для перевірки без реальних платежів
- **Email:** Переконайтеся, що ваш Google аккаунт має дозвіл на відправку email
- **CORS:** Google Apps Script може мати обмеження CORS, використовуйте `mode: 'no-cors'`

## Додаткова інформація

- Документація WayForPay: https://wiki.wayforpay.com/
- Документація Google Apps Script: https://developers.google.com/apps-script














