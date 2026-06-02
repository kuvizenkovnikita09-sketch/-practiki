document.addEventListener('DOMContentLoaded', () => {
    // 1. Динамический подсчет количества изображений (ПР №3)
    const galleryItems = document.querySelectorAll('.gallery-item');
    const imageCounter = document.getElementById('image-counter');
    
    if (imageCounter) {
        imageCounter.textContent = galleryItems.length;
    }

    // 2. Инициализация и динамический подсчет лайков
    const likeButtons = document.querySelectorAll('.like-btn');
    const totalLikesElement = document.getElementById('total-likes');

    function updateTotalLikes() {
        let total = 0;
        document.querySelectorAll('.likes-count').forEach(span => {
            total += parseInt(span.textContent);
        });
        if (totalLikesElement) {
            totalLikesElement.textContent = total;
        }
    }
    
    // Считаем сумму при первой загрузке страницы
    updateTotalLikes();

    // Обработчик события клика по лайку (ПР №3)
    likeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Предотвращаем конфликты
            
            const likesCountSpan = this.querySelector('.likes-count');
            let currentLikes = parseInt(likesCountSpan.textContent);
            const icon = this.querySelector('i');

            if (this.classList.contains('liked')) {
                // Убираем лайк
                this.classList.remove('liked');
                likesCountSpan.textContent = currentLikes - 1;
                icon.classList.replace('fas', 'far'); // Меняем на контурное сердечко
            } else {
                // Ставим лайк
                this.classList.add('liked');
                likesCountSpan.textContent = currentLikes + 1;
                icon.classList.replace('far', 'fas'); // Меняем на закрашенное сердечко
            }

            // Обновляем общую сумму лайков в панели управления
            updateTotalLikes();
        });
    });

    // 3. Интерактивная фильтрация изображений по категориям (Творческое задание из ПР №3)
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Убираем активный класс со всех кнопок и добавляем текущей
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            let visibleCount = 0;

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    visibleCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            // Корректируем счетчик изображений под текущий фильтр
            if (imageCounter) {
                imageCounter.textContent = visibleCount;
            }
        });
    });
});