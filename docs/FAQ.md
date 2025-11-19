# Часто задаваемые вопросы (FAQ)

## 📚 Общие вопросы

### Что такое Heretic?

Heretic - это стартовый шаблон проекта для разработки веб-приложений с использованием браузера Brave. Он включает примеры кода, документацию и настройки для быстрого старта.

### Почему именно Brave?

Brave - это браузер на базе Chromium с улучшенной приватностью, встроенной блокировкой рекламы и трекеров. Он полностью совместим с Chrome, но предоставляет дополнительные функции безопасности.

### Можно ли использовать другой браузер?

Да! Этот проект работает в любом современном браузере (Chrome, Firefox, Edge, Safari). Brave просто рекомендован для лучшего опыта.

## 🚀 Установка и настройка

### Как установить Brave?

**Linux (Ubuntu/Debian)**:
```bash
sudo apt install brave-browser
```

**macOS**:
```bash
brew install --cask brave-browser
```

**Windows**:
Скачайте с https://brave.com/

### Нужен ли Node.js для этого проекта?

Node.js нужен только если вы хотите использовать `npm run dev` для запуска dev-сервера с live reload. Для простого открытия HTML файлов Node.js не требуется.

### Как запустить проект без npm?

Вы можете:

1. **Открыть файл напрямую**: Перетащите `index.html` в Brave
2. **Python HTTP сервер**:
   ```bash
   python3 -m http.server 3000
   ```
3. **PHP встроенный сервер**:
   ```bash
   php -S localhost:3000
   ```
4. **VS Code Live Server**: Установите расширение и запустите

## 🐛 Проблемы и решения

### Brave Shields блокирует мои скрипты

**Проблема**: Скрипты или стили не загружаются.

**Решение**:
1. Кликните на иконку льва (🦁) в адресной строке
2. Переключите "Shields" в "OFF" для localhost
3. Перезагрузите страницу

### Страница не обновляется после изменений

**Возможные причины и решения**:

1. **Кэширование**:
   - Жесткая перезагрузка: `Ctrl+Shift+R` (Windows/Linux) или `Cmd+Shift+R` (macOS)
   - Откройте DevTools → Network → включите "Disable cache"

2. **Файл не сохранен**:
   - Убедитесь, что файл сохранен (`Ctrl+S`)
   - Проверьте, что редактируете правильный файл

3. **Service Worker**:
   - DevTools → Application → Service Workers → Unregister

### CORS ошибки при локальной разработке

**Проблема**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Решение**:

1. **Используйте локальный сервер** (не `file://`):
   ```bash
   npm run dev
   ```

2. **Временно отключите CORS** (только для разработки!):
   ```bash
   brave-browser --disable-web-security --user-data-dir=/tmp/brave-dev
   ```
   ⚠️ Используйте отдельный профиль!

3. **Настройте CORS на сервере** (для production):
   ```javascript
   // Express.js пример
   app.use((req, res, next) => {
       res.header('Access-Control-Allow-Origin', '*');
       next();
   });
   ```

### Модули ES6 не загружаются

**Проблема**: `Failed to load module script: Expected a JavaScript module script`

**Решение**:

1. **Используйте HTTP сервер** (не `file://`)
2. **Используйте правильный MIME-type**:
   ```html
   <script type="module" src="app.js"></script>
   ```
3. **Используйте расширение `.mjs`** для ES модулей

### npm run dev не работает

**Проблема**: `command not found: npm` или ошибки при запуске

**Решение**:

1. **Установите Node.js**:
   ```bash
   # Проверьте установку
   node --version
   npm --version
   ```

2. **Установите зависимости**:
   ```bash
   npm install
   ```

3. **Попробуйте альтернативу**:
   ```bash
   npm run serve  # Python HTTP сервер
   ```

### Порт 3000 уже занят

**Проблема**: `Error: listen EADDRINUSE: address already in use :::3000`

**Решение**:

1. **Используйте другой порт**:
   ```bash
   npx http-server -p 8080
   ```

2. **Найдите процесс на порту 3000**:
   ```bash
   # Linux/macOS
   lsof -i :3000
   kill -9 <PID>

   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

## 🛠 DevTools

### DevTools не открываются

**Решение**:

1. Попробуйте разные способы:
   - `F12`
   - `Ctrl+Shift+I` (Windows/Linux)
   - `Cmd+Opt+I` (macOS)
   - Правый клик → "Просмотреть код"

2. Проверьте, не отключены ли DevTools в корпоративной политике

### Консоль не показывает логи

**Проверьте**:

1. **Уровень логов**: Убедитесь, что выбраны все уровни (Verbose, Info, Warnings, Errors)
2. **Фильтры**: Очистите фильтры в консоли
3. **Preserve log**: Включите "Preserve log" для сохранения логов между перезагрузками

### Network вкладка пустая

**Решение**:

1. Обновите страницу с открытыми DevTools
2. Включите "Preserve log"
3. Отключите расширения, которые могут блокировать запросы

## 💻 Разработка

### Как добавить свои страницы?

1. Создайте новый HTML файл:
   ```html
   <!-- about.html -->
   <!DOCTYPE html>
   <html lang="ru">
   <head>
       <meta charset="UTF-8">
       <title>О проекте</title>
       <link rel="stylesheet" href="styles/main.css">
   </head>
   <body>
       <h1>О проекте</h1>
       <script src="scripts/main.js"></script>
   </body>
   </html>
   ```

2. Добавьте ссылку в `index.html`:
   ```html
   <a href="about.html">О проекте</a>
   ```

### Как использовать препроцессоры (Sass, Less)?

Установите соответствующие инструменты:

**Sass**:
```bash
npm install -D sass
```

`package.json`:
```json
{
  "scripts": {
    "sass": "sass styles/scss:styles/css --watch"
  }
}
```

**Less**:
```bash
npm install -D less
```

### Как добавить TypeScript?

1. Установите TypeScript:
   ```bash
   npm install -D typescript
   ```

2. Создайте `tsconfig.json`:
   ```json
   {
     "compilerOptions": {
       "target": "ES6",
       "module": "ES6",
       "outDir": "./dist",
       "strict": true
     },
     "include": ["scripts/**/*"]
   }
   ```

3. Добавьте скрипт в `package.json`:
   ```json
   {
     "scripts": {
       "build": "tsc",
       "watch": "tsc --watch"
     }
   }
   ```

### Как добавить React/Vue/Angular?

Этот проект - простой стартер для vanilla JavaScript. Для фреймворков используйте их CLI:

**React**:
```bash
npx create-react-app my-app
```

**Vue**:
```bash
npm create vue@latest
```

**Angular**:
```bash
npx @angular/cli new my-app
```

## 🔒 Безопасность

### Безопасно ли отключать Brave Shields?

Для локальной разработки (localhost) - да, безопасно. Не отключайте Shields на публичных сайтах!

### Что делать с самоподписанными сертификатами?

Для HTTPS разработки используйте `mkcert`:

```bash
# Установка
brew install mkcert  # macOS
# или скачайте с GitHub для Windows/Linux

# Создание сертификатов
mkcert -install
mkcert localhost 127.0.0.1 ::1

# Используйте cert.pem и key.pem в вашем сервере
```

### Как защитить API ключи в frontend?

**Важно**: Никогда не храните секретные ключи в frontend коде!

Решения:
1. Используйте переменные окружения (`.env`)
2. Создайте backend proxy для API вызовов
3. Используйте серверные функции (Netlify Functions, Vercel Functions)

## 📱 Мобильная разработка

### Как тестировать на реальном устройстве?

1. **Найдите локальный IP**:
   ```bash
   # Linux/macOS
   ifconfig | grep inet

   # Windows
   ipconfig
   ```

2. **Убедитесь, что устройства в одной сети**

3. **Откройте на телефоне**:
   ```
   http://192.168.1.100:3000
   ```

### Как использовать Device Mode?

1. `Ctrl/Cmd + Shift + M` в DevTools
2. Выберите устройство из списка
3. Поверните экран
4. Настройте throttling

## 🎨 Стилизация

### CSS не применяется

**Проверьте**:

1. **Путь к файлу правильный**:
   ```html
   <link rel="stylesheet" href="styles/main.css">
   ```

2. **MIME-type корректный** (должен быть `text/css`)

3. **Нет синтаксических ошибок** в CSS

4. **Специфичность**: Ваши стили могут перезаписываться другими правилами

### Как отладить CSS?

1. **Elements панель** → выберите элемент
2. **Styles панель** → смотрите применённые стили
3. **Computed панель** → смотрите вычисленные значения
4. **Перечёркнутые стили** = переопределены более специфичными

## 🚀 Производительность

### Страница загружается медленно

**Оптимизация**:

1. **Минификация**:
   ```bash
   # CSS
   npx clean-css-cli -o styles/main.min.css styles/main.css

   # JavaScript
   npx terser scripts/main.js -o scripts/main.min.js
   ```

2. **Сжатие изображений**:
   ```bash
   npx imagemin images/* --out-dir=images/optimized
   ```

3. **Используйте Lighthouse**:
   DevTools → Lighthouse → Generate report

### Как измерить производительность?

1. **Performance панель**: Запишите профиль загрузки
2. **Lighthouse**: Комплексный аудит
3. **Coverage**: Найдите неиспользуемый код
4. **Console timing**:
   ```javascript
   console.time('Загрузка данных');
   // ... код ...
   console.timeEnd('Загрузка данных');
   ```

## 🔄 Git и версионирование

### Какие файлы добавить в .gitignore?

Уже добавлены в `.gitignore`:
- `node_modules/`
- Логи
- `.env` файлы
- Системные файлы
- Build файлы

### Как создать коммит?

```bash
git add .
git commit -m "Описание изменений"
git push
```

## 📚 Дополнительные ресурсы

### Где учиться веб-разработке?

- [MDN Web Docs](https://developer.mozilla.org/ru/) - лучшая документация
- [JavaScript.info](https://javascript.info/ru) - учебник по JS
- [FreeCodeCamp](https://www.freecodecamp.org/) - бесплатные курсы
- [Web.dev](https://web.dev/) - гайды от Google

### Полезные расширения для Brave

1. **React Developer Tools**
2. **Vue.js devtools**
3. **Redux DevTools**
4. **JSON Formatter**
5. **ColorZilla**
6. **WhatFont**
7. **CSS Peeper**

### Полезные VS Code расширения

1. **Live Server** - автообновление
2. **Prettier** - форматирование кода
3. **ESLint** - проверка JavaScript
4. **Auto Rename Tag** - переименование парных тегов
5. **CSS Peek** - быстрый переход к CSS

## ❓ Всё ещё не работает?

Если ничего не помогло:

1. Проверьте консоль браузера на ошибки
2. Отключите все расширения браузера
3. Попробуйте в режиме инкогнито
4. Очистите кэш и cookies
5. Перезапустите браузер
6. Перезапустите компьютер (иногда помогает!)

---

**Не нашли ответ?**

Создайте issue в репозитории или обратитесь к [README.md](../README.md) для более подробной информации.
