# Руководство по использованию DevTools в Brave

## Введение

Brave использует те же DevTools (инструменты разработчика), что и Google Chrome, так как оба браузера основаны на движке Chromium. Это означает, что все инструменты и функции Chrome DevTools доступны и в Brave.

## Открытие DevTools

### Способы открытия

1. **Горячие клавиши**:
   - Windows/Linux: `F12` или `Ctrl + Shift + I`
   - macOS: `Cmd + Option + I`

2. **Контекстное меню**:
   - Правый клик на странице → "Просмотреть код" или "Inspect"

3. **Меню браузера**:
   - Brave → Дополнительные инструменты → Инструменты разработчика

## Основные панели

### 1. Elements (Элементы)

Позволяет просматривать и редактировать HTML и CSS в реальном времени.

**Основные функции**:
- Просмотр DOM-дерева
- Редактирование HTML на лету
- Изменение CSS стилей
- Просмотр вычисленных стилей (Computed)
- Анализ box model (отступы, границы, padding)

**Полезные советы**:
```javascript
// Выбрать элемент в консоли
$0 // Последний выбранный элемент
$1 // Предпоследний выбранный элемент

// Скопировать элемент
copy($0)
```

### 2. Console (Консоль)

Интерактивная JavaScript консоль для выполнения кода и просмотра логов.

**Уровни логов**:
```javascript
console.log('Информация');
console.info('Информационное сообщение');
console.warn('Предупреждение');
console.error('Ошибка');
console.debug('Отладочное сообщение');
```

**Группировка логов**:
```javascript
console.group('Группа');
console.log('Пункт 1');
console.log('Пункт 2');
console.groupEnd();

// Свернутая группа
console.groupCollapsed('Свернутая группа');
console.log('Скрытый пункт');
console.groupEnd();
```

**Таблицы**:
```javascript
const users = [
    { name: 'Иван', age: 25 },
    { name: 'Мария', age: 30 }
];
console.table(users);
```

**Замер времени**:
```javascript
console.time('Операция');
// Ваш код
console.timeEnd('Операция');
```

### 3. Sources (Источники)

Отладка JavaScript кода с точками останова (breakpoints).

**Типы breakpoints**:
1. **Line breakpoint** - остановка на конкретной строке
2. **Conditional breakpoint** - остановка при выполнении условия
3. **Logpoint** - вывод сообщения без остановки
4. **DOM breakpoint** - остановка при изменении DOM
5. **Event listener breakpoint** - остановка на событиях

**Навигация при отладке**:
- `F8` - продолжить выполнение
- `F10` - шаг через (step over)
- `F11` - шаг в (step into)
- `Shift + F11` - шаг из (step out)

**Watch expressions**:
```javascript
// Добавьте выражения для отслеживания
myVariable
myObject.property
myArray.length
```

### 4. Network (Сеть)

Мониторинг всех сетевых запросов.

**Типы запросов**:
- XHR/Fetch - AJAX запросы
- JS - JavaScript файлы
- CSS - Стили
- Img - Изображения
- Media - Видео/аудио
- Font - Шрифты
- Doc - HTML документы
- WS - WebSocket соединения

**Полезные фильтры**:
```
domain:example.com - запросы к домену
-domain:google.com - исключить домен
larger-than:100k - файлы больше 100KB
status-code:404 - код ответа 404
```

**Throttling (имитация медленного соединения)**:
- Fast 3G
- Slow 3G
- Offline
- Custom - настраиваемая скорость

### 5. Performance (Производительность)

Профилирование производительности страницы.

**Что анализировать**:
- Время загрузки
- FPS (кадры в секунду)
- Загрузка CPU
- Утечки памяти
- Layout shifts

**Метрики**:
- FCP (First Contentful Paint)
- LCP (Largest Contentful Paint)
- TTI (Time to Interactive)
- TBT (Total Blocking Time)
- CLS (Cumulative Layout Shift)

### 6. Memory (Память)

Анализ использования памяти и поиск утечек.

**Типы снимков**:
1. **Heap snapshot** - снимок кучи памяти
2. **Allocation timeline** - временная линия выделения памяти
3. **Allocation sampling** - выборка выделений

### 7. Application (Приложение)

Управление хранилищем данных и PWA.

**Что можно просмотреть**:
- Local Storage
- Session Storage
- IndexedDB
- Web SQL
- Cookies
- Cache Storage
- Service Workers
- Manifest

## Полезные команды консоли

### Утилиты для работы с DOM

```javascript
// Выбор элементов (как jQuery)
$('div')              // querySelector
$$('div')             // querySelectorAll
$x('//div')           // XPath

// Последние выбранные элементы
$0, $1, $2, $3, $4

// Получить event listeners
getEventListeners($0)

// Мониторинг событий
monitorEvents($0)
monitorEvents($0, 'click')
unmonitorEvents($0)
```

### Утилиты для отладки

```javascript
// Вывести все свойства объекта
dir(object)

// Инспектировать элемент
inspect($0)

// Очистить консоль
clear()

// Скопировать в буфер обмена
copy(object)

// Список всех ключей объекта
keys(object)

// Список всех значений объекта
values(object)
```

### Утилиты для профилирования

```javascript
// Профилирование CPU
profile('Мой профиль')
// Ваш код
profileEnd('Мой профиль')

// Мониторинг вызовов функции
monitor(myFunction)
unmonitor(myFunction)

// Трассировка вызовов
console.trace()
```

## Snippets (Фрагменты кода)

Сохраняйте часто используемые скрипты в DevTools:

1. Откройте панель **Sources**
2. Вкладка **Snippets**
3. **+ New snippet**
4. Напишите код
5. `Ctrl + Enter` для запуска

**Пример полезного snippet**:
```javascript
// Показать все изображения без alt
const images = $$('img:not([alt])');
console.log(`Найдено ${images.length} изображений без alt`);
images.forEach(img => {
    img.style.border = '3px solid red';
});
```

## Device Mode (Режим устройства)

Эмуляция мобильных устройств:

1. `Ctrl/Cmd + Shift + M` - включить режим устройства
2. Выберите устройство из списка
3. Поверните устройство
4. Настройте throttling сети

**Пользовательские размеры**:
- Edit → Add custom device
- Укажите размеры, DPR, User Agent

## Lighthouse

Аудит производительности, доступности, SEO:

1. Откройте панель **Lighthouse**
2. Выберите категории для проверки
3. Нажмите **Generate report**
4. Изучите рекомендации

**Категории**:
- Performance - производительность
- Accessibility - доступность
- Best Practices - лучшие практики
- SEO - поисковая оптимизация
- PWA - Progressive Web App

## Coverage (Покрытие кода)

Найдите неиспользуемый JavaScript и CSS:

1. `Ctrl/Cmd + Shift + P`
2. Введите "Coverage"
3. Нажмите **Start instrumenting coverage**
4. Используйте сайт
5. Остановите запись
6. Просмотрите неиспользуемый код (красным)

## Полезные настройки

### Settings (Настройки)

`F1` или иконка шестеренки в DevTools

**Рекомендуемые настройки**:
- ✓ Disable cache (while DevTools is open)
- ✓ Auto-open DevTools for popups
- ✓ Show rulers
- ✓ Show user agent shadow DOM
- ✓ Enable custom formatters

### Experiments

`Settings → Experiments` - экспериментальные функции

**Полезные эксперименты**:
- Full accessibility tree
- Dual-screen emulation
- CSS Overview

## Горячие клавиши

### Общие

| Действие | Windows/Linux | macOS |
|----------|---------------|-------|
| Открыть DevTools | `F12` / `Ctrl+Shift+I` | `Cmd+Opt+I` |
| Консоль | `Ctrl+Shift+J` | `Cmd+Opt+J` |
| Последняя панель | `Ctrl+Shift+D` | `Cmd+Opt+D` |
| Device mode | `Ctrl+Shift+M` | `Cmd+Shift+M` |
| Поиск файлов | `Ctrl+P` | `Cmd+P` |
| Командная палитра | `Ctrl+Shift+P` | `Cmd+Shift+P` |
| Настройки | `F1` | `F1` |

### Elements

| Действие | Клавиша |
|----------|---------|
| Редактировать HTML | `F2` |
| Редактировать атрибут | `Enter` |
| Скрыть элемент | `H` |
| Следующий элемент | `↓` |
| Развернуть/свернуть | `→` / `←` |

### Console

| Действие | Клавиша |
|----------|---------|
| Очистить консоль | `Ctrl+L` |
| Многострочный ввод | `Shift+Enter` |
| Предыдущая команда | `↑` |
| Следующая команда | `↓` |
| Автодополнение | `Tab` |

## Советы и трюки

### 1. Сохранение изменений

Используйте **Local Overrides** для сохранения изменений CSS/JS:
1. Sources → Overrides
2. Enable Local Overrides
3. Выберите папку
4. Редактируйте файлы - изменения сохранятся

### 2. Быстрое редактирование

Дважды кликните на любое значение в панели Elements для быстрого редактирования.

### 3. Скриншоты

```
Ctrl/Cmd + Shift + P → "screenshot"
- Capture full size screenshot
- Capture node screenshot
- Capture screenshot
```

### 4. Копирование

Правый клик в Network → Copy → Copy as fetch/cURL/PowerShell

### 5. Preserve log

В Network включите "Preserve log" чтобы сохранять логи между перезагрузками страниц.

## Brave-специфичные особенности

### Brave Shields

Brave Shields может блокировать:
- Трекеры
- Рекламу
- Куки
- Fingerprinting
- Скрипты

**Для разработки**:
Отключите Shields для localhost:
1. Кликните на иконку льва
2. Переключите Shields в "Off"

### Brave Rewards

Brave Rewards не влияет на DevTools, но может быть полезен для тестирования BAT интеграции.

## Дополнительные ресурсы

- [Chrome DevTools Docs](https://developer.chrome.com/docs/devtools/)
- [DevTools Tips](https://devtoolstips.org/)
- [Brave Support](https://support.brave.com/)

---

Это руководство покрывает основные возможности DevTools в Brave. Практикуйтесь и изучайте новые функции!
