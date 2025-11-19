/**
 * Heretic - Основной JavaScript файл
 * Примеры работы с DOM и консолью браузера
 */

// Проверка загрузки скрипта
console.log('%c🦁 Heretic загружен успешно!', 'color: #fb542b; font-size: 16px; font-weight: bold;');
console.log('%cДобро пожаловать в Brave браузер!', 'color: #ff6b35; font-size: 14px;');

// Логирование информации о браузере
console.group('ℹ️ Информация о браузере');
console.log('User Agent:', navigator.userAgent);
console.log('Язык:', navigator.language);
console.log('Онлайн:', navigator.onLine);
console.log('Платформа:', navigator.platform);
console.log('Размер окна:', `${window.innerWidth}x${window.innerHeight}`);
console.groupEnd();

// Проверка возможностей браузера
console.group('✅ Поддержка возможностей');
console.log('LocalStorage:', typeof(Storage) !== "undefined");
console.log('Service Workers:', 'serviceWorker' in navigator);
console.log('Geolocation:', 'geolocation' in navigator);
console.log('WebSocket:', 'WebSocket' in window);
console.log('Fetch API:', 'fetch' in window);
console.groupEnd();

// Инициализация после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ DOM полностью загружен');

    initializeDemo();
    displayBrowserInfo();
    setupEventListeners();

    // Приветственное сообщение
    setTimeout(() => {
        console.log(
            '%c💡 Совет: Откройте вкладку Console в DevTools для просмотра логов!',
            'background: #222; color: #bada55; padding: 5px; border-radius: 3px;'
        );
    }, 1000);
});

/**
 * Инициализация демонстрационного функционала
 */
function initializeDemo() {
    const button = document.getElementById('demoButton');
    const output = document.getElementById('demoOutput');

    if (button && output) {
        button.addEventListener('click', function() {
            const timestamp = new Date().toLocaleTimeString('ru-RU');
            const messages = [
                '🎉 Отлично! JavaScript работает!',
                '🚀 Brave браузер работает идеально!',
                '✨ Всё настроено правильно!',
                '🎯 DevTools готов к использованию!',
                '🔥 Начинайте разработку!'
            ];

            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            output.textContent = `${randomMessage} (${timestamp})`;

            console.log(`🖱️ Кнопка нажата в ${timestamp}`);
            console.log(`📝 Сообщение: ${randomMessage}`);

            // Эффект анимации
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 100);
        });

        console.log('✓ Демо-кнопка инициализирована');
    }
}

/**
 * Отображение информации о браузере на странице
 */
function displayBrowserInfo() {
    // Определение браузера
    const isBrave = navigator.brave && navigator.brave.isBrave;

    if (isBrave) {
        isBrave.name().then((name) => {
            console.log('%c🦁 Вы используете Brave Browser!', 'color: #fb542b; font-size: 14px; font-weight: bold;');
        }).catch(() => {
            console.log('Brave API недоступен');
        });
    } else {
        console.warn('⚠️ Похоже, вы используете не Brave браузер. Некоторые функции могут работать иначе.');
    }
}

/**
 * Настройка обработчиков событий
 */
function setupEventListeners() {
    // Отслеживание изменения размера окна
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            console.log(`📐 Размер окна изменен: ${window.innerWidth}x${window.innerHeight}`);
        }, 250);
    });

    // Отслеживание онлайн/офлайн статуса
    window.addEventListener('online', () => {
        console.log('✅ Подключение к интернету восстановлено');
    });

    window.addEventListener('offline', () => {
        console.warn('⚠️ Подключение к интернету потеряно');
    });

    // Отслеживание видимости страницы
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            console.log('👁️ Страница скрыта');
        } else {
            console.log('👁️ Страница видима');
        }
    });

    console.log('✓ Обработчики событий настроены');
}

/**
 * Пример работы с LocalStorage
 */
function demoLocalStorage() {
    const key = 'heretic-demo';
    const value = {
        timestamp: Date.now(),
        message: 'Привет от Heretic!',
        browser: 'Brave'
    };

    try {
        localStorage.setItem(key, JSON.stringify(value));
        console.log('💾 Данные сохранены в LocalStorage:', value);

        const retrieved = JSON.parse(localStorage.getItem(key));
        console.log('📖 Данные загружены из LocalStorage:', retrieved);
    } catch (e) {
        console.error('❌ Ошибка работы с LocalStorage:', e);
    }
}

/**
 * Пример замера производительности
 */
function demoPerformance() {
    console.time('⏱️ Операция');

    // Симуляция работы
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
        sum += i;
    }

    console.timeEnd('⏱️ Операция');
    console.log('Результат:', sum);
}

/**
 * Пример работы с Fetch API
 */
async function demoFetch() {
    console.log('🌐 Выполнение тестового запроса...');

    try {
        const response = await fetch('https://api.github.com/zen');
        const data = await response.text();
        console.log('📡 Ответ получен:', data);
    } catch (error) {
        console.error('❌ Ошибка запроса:', error);
    }
}

// Экспорт функций для использования в консоли
window.HereticDemo = {
    localStorage: demoLocalStorage,
    performance: demoPerformance,
    fetch: demoFetch
};

console.log(
    '%c📚 Доступные демо-функции:\n' +
    'HereticDemo.localStorage() - работа с LocalStorage\n' +
    'HereticDemo.performance() - замер производительности\n' +
    'HereticDemo.fetch() - пример Fetch API',
    'color: #888; font-family: monospace;'
);
