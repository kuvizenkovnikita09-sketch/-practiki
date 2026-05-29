// Практическая работа №6: JavaScript для интерактивности

document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен!');

    // Навигация
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Удаляем активный класс со всех ссылок
            navLinks.forEach(l => l.classList.remove('active'));

            // Добавляем активный класс к текущей ссылке
            this.classList.add('active');
        });
    });

    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Форма обратной связи
    const feedbackForm = document.querySelector('.feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const feedback = document.getElementById('feedback').value;

            if (name && feedback) {
                console.log('Имя:', name);
                console.log('Мнение:', feedback);

                alert('Спасибо за ваше мнение, ' + name + '!');

                // Очищаем форму
                feedbackForm.reset();
            }
        });
    }

    // Проверка при прокрутке
    window.addEventListener('scroll', function() {
        // Можно добавить эффекты при прокрутке
        const scrollPosition = window.scrollY;
        console.log('Позиция прокрутки:', scrollPosition);
    });

    // Информация о странице
    console.log('URL страницы:', window.location.href);
    console.log('Название страницы:', document.title);
});

// Функция для копирования кода в буфер обмена
function copyCode(element) {
    const code = element.textContent;
    navigator.clipboard.writeText(code).then(() => {
        alert('Код скопирован в буфер обмена!');
    }).catch(err => {
        console.error('Ошибка копирования:', err);
    });
}

// Функция для отправки на GitHub
function openGitHub() {
    window.open('https://github.com', '_blank');
}

// Проверка поддержки функций браузера
function checkBrowserSupport() {
    console.log('Проверка поддержки браузером:');
    console.log('LocalStorage:', typeof(Storage) !== 'undefined');
    console.log('Geolocation:', 'geolocation' in navigator);
    console.log('ServiceWorker:', 'serviceWorker' in navigator);
}

// Вызываем проверку при загрузке
checkBrowserSupport();

// Обработка ошибок
window.addEventListener('error', function(event) {
    console.error('Ошибка:', event.error);
});
