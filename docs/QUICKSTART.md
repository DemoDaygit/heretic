# Быстрый старт с Heretic в Brave

## 🚀 За 5 минут

### Шаг 1: Установка Brave (если еще не установлен)

**Linux (Ubuntu/Debian)**:
```bash
sudo curl -fsSLo /usr/share/keyrings/brave-browser-archive-keyring.gpg https://brave-browser-apt-release.s3.brave.com/brave-browser-archive-keyring.gpg

echo "deb [signed-by=/usr/share/keyrings/brave-browser-archive-keyring.gpg] https://brave-browser-apt-release.s3.brave.com/ stable main" | sudo tee /etc/apt/sources.list.d/brave-browser-release.list

sudo apt update
sudo apt install brave-browser
```

**macOS**:
```bash
brew install --cask brave-browser
```

**Windows**:
Скачайте установщик с https://brave.com/

### Шаг 2: Открытие проекта

**Вариант A: Прямое открытие HTML файла**

1. Откройте Brave браузер
2. Перетащите файл `index.html` в окно браузера
3. Или используйте `Ctrl+O` (Windows/Linux) / `Cmd+O` (macOS) и выберите `index.html`

**Вариант B: Использование локального сервера** (рекомендуется)

```bash
# Установите зависимости (первый раз)
npm install

# Запустите dev-сервер
npm run dev
```

Brave автоматически откроет `http://localhost:3000`

### Шаг 3: Откройте DevTools

Нажмите `F12` или `Ctrl+Shift+I` (Windows/Linux) / `Cmd+Opt+I` (macOS)

### Шаг 4: Начните разработку!

Теперь вы можете:
- ✅ Редактировать HTML в `index.html`
- ✅ Изменять стили в `styles/main.css`
- ✅ Писать JavaScript в `scripts/main.js`
- ✅ Использовать DevTools для отладки

## 📁 Структура проекта

```
heretic/
├── index.html          # Главная страница
├── styles/
│   └── main.css       # Основные стили
├── scripts/
│   └── main.js        # Основной JavaScript
├── docs/              # Документация
│   ├── DEVTOOLS.md   # Руководство по DevTools
│   ├── QUICKSTART.md # Этот файл
│   └── FAQ.md        # Часто задаваемые вопросы
├── package.json       # Конфигурация npm
├── .gitignore        # Игнорируемые файлы для Git
└── README.md         # Полное руководство
```

## 🎯 Первые шаги

### 1. Проверьте, что всё работает

Откройте `index.html` в Brave и:
- Нажмите кнопку "Нажми меня!" на странице
- Откройте консоль (`F12`) - должны быть цветные логи
- Проверьте, что страница отображается корректно

### 2. Измените что-нибудь

Попробуйте изменить:

**HTML** (`index.html`):
```html
<h1>🦁 Мой первый проект в Brave</h1>
```

**CSS** (`styles/main.css`):
```css
:root {
    --primary-color: #0066ff; /* Измените цвет */
}
```

**JavaScript** (`scripts/main.js`):
```javascript
console.log('Привет из моего проекта!');
```

Сохраните файлы и перезагрузите страницу (`Ctrl+R` или `F5`).

### 3. Используйте Live Reload

Для автоматической перезагрузки при изменениях:

```bash
npm run dev
```

Теперь при изменении файлов страница будет обновляться автоматически!

## 🛠 Полезные команды

### NPM команды

```bash
npm start          # Запустить простой HTTP-сервер
npm run dev        # Запустить dev-сервер с live reload
npm run serve      # Запустить Python HTTP-сервер
```

### Альтернативные способы запуска сервера

**Без npm (Python)**:
```bash
# Python 3
python3 -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

**Без npm (PHP)**:
```bash
php -S localhost:3000
```

**Расширение VS Code**:
1. Установите расширение "Live Server"
2. Правый клик на `index.html`
3. "Open with Live Server"

## 🎨 Настройка Brave для разработки

### Отключите Brave Shields для localhost

1. Откройте `http://localhost:3000`
2. Кликните на иконку льва (🦁) в адресной строке
3. Переключите "Shields" в положение "OFF"

Это предотвратит блокировку локальных скриптов и стилей.

### Включите отключение кэша в DevTools

1. Откройте DevTools (`F12`)
2. Откройте вкладку "Network"
3. Поставьте галочку "Disable cache"

Теперь при открытых DevTools кэш будет отключен.

### Настройте автооткрытие DevTools

`brave://settings/` → Поиск "devtools" → Включите нужные опции

## 🎓 Следующие шаги

### Изучите документацию

1. [README.md](../README.md) - полное руководство
2. [DEVTOOLS.md](DEVTOOLS.md) - подробное руководство по DevTools
3. [FAQ.md](FAQ.md) - ответы на частые вопросы

### Попробуйте примеры из консоли

Откройте DevTools консоль и попробуйте:

```javascript
// Демо LocalStorage
HereticDemo.localStorage()

// Демо производительности
HereticDemo.performance()

// Демо Fetch API
HereticDemo.fetch()
```

### Экспериментируйте с DevTools

1. **Elements** - измените стили прямо в браузере
2. **Console** - выполните JavaScript код
3. **Network** - посмотрите, какие ресурсы загружаются
4. **Sources** - установите breakpoint и отладьте код

## 💡 Советы для начинающих

### 1. Используйте горячую перезагрузку

Всегда используйте `npm run dev` вместо прямого открытия файлов - это намного удобнее!

### 2. Держите DevTools открытыми

Привыкайте работать с открытыми DevTools - там много полезной информации об ошибках и предупреждениях.

### 3. Смотрите в консоль

Если что-то не работает - первым делом откройте консоль (`F12`), там обычно видно ошибки.

### 4. Используйте автодополнение

В консоли DevTools есть автодополнение - нажимайте `Tab` при вводе команд.

### 5. Не забывайте про кэш

Если изменения не применяются - попробуйте жесткую перезагрузку: `Ctrl+Shift+R` или `Cmd+Shift+R`.

## 🔍 Проверочный список

Убедитесь, что у вас всё настроено:

- [ ] Brave браузер установлен
- [ ] Проект открывается в браузере
- [ ] DevTools открывается (`F12`)
- [ ] Консоль показывает приветственные логи
- [ ] Кнопка "Нажми меня!" работает
- [ ] Стили применяются корректно
- [ ] Live reload работает (если используете `npm run dev`)

## ❓ Проблемы?

Если что-то не работает:

1. Проверьте консоль на ошибки
2. Отключите Brave Shields для localhost
3. Попробуйте жесткую перезагрузку (`Ctrl+Shift+R`)
4. Убедитесь, что файлы сохранены
5. Проверьте, что сервер запущен (если используете `npm run dev`)

Подробнее в [FAQ.md](FAQ.md) или в основном [README.md](../README.md).

## 🎉 Готово!

Теперь вы готовы к разработке в Brave! Приятного кодинга! 🚀

---

**Полезные ссылки**:
- [Brave Browser](https://brave.com/)
- [Brave Support](https://support.brave.com/)
- [MDN Web Docs](https://developer.mozilla.org/ru/)
