# Практическая работа №6: Публикация на GitHub

## 📌 Цель работы

Публикация сайта на GitHub Pages и подготовка к защите проекта.

## 📚 Что изучается

- Система контроля версий Git
- Команды Git (init, add, commit, push)
- Создание репозитория на GitHub
- GitHub Pages для публикации
- Структура проекта
- Документирование проекта

## 📁 Структура файлов

```
practika-6-github-deploy/
├── index.html           # Главная страница
├── css/
│   └── style.css       # Стили сайта
├── js/
│   └── script.js       # JavaScript скрипты
├── images/             # Папка для изображений
└── README.md           # Документация проекта
```

## 🔧 Git команды

### Инициализация

```bash
# Инициализируем новый репозиторий
git init

# Проверяем статус
git status
```

### Добавление файлов

```bash
# Добавить все файлы
git add .

# Добавить конкретный файл
git add index.html

# Добавить все файлы в папке
git add css/
```

### Коммит

```bash
# Создать коммит
git commit -m "Описание изменений"

# С пояснением
git commit -m "Описание" -m "Подробное объяснение"
```

### Отправка на GitHub

```bash
# Добавить удалённый репозиторий
git remote add origin https://github.com/username/repo.git

# Отправить на GitHub
git push -u origin main

# Последующие отправки
git push
```

### Дополнительные команды

```bash
# История коммитов
git log

# Просмотр изменений
git diff

# Клонирование репозитория
git clone https://github.com/username/repo.git

# Обновление из удалённого
git pull
```

## 🚀 Публикация на GitHub Pages

### Шаг 1: Создание репозитория

1. Перейдите на GitHub
2. Нажмите "New repository"
3. Название: `username.github.io` (для главной страницы)
   или просто `project-name` (для проекта)
4. Добавьте описание
5. Выберите "Public"
6. Нажмите "Create repository"

### Шаг 2: Инициализация локально

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

### Шаг 3: Включение GitHub Pages

1. Откройте репозиторий на GitHub
2. Перейдите в Settings → Pages
3. Выберите "main" ветку
4. Нажмите "Save"
5. Ваш сайт будет доступен по адресу:
   - `https://username.github.io/` (если repo - username.github.io)
   - `https://username.github.io/repo-name/` (если другое имя)

## 📝 Структура проекта для GitHub

```
.
├── index.html           # Главная страница
├── README.md            # Описание проекта
├── .gitignore          # Исключаемые файлы
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── example.jpg
└── docs/               # Дополнительная документация
    └── guide.md
```

## 📄 Хороший README.md

```markdown
# Название проекта

Краткое описание

## Демо

Ссылка на живой проект

## Особенности

- Особенность 1
- Особенность 2

## Установка

Инструкции установки

## Использование

Примеры использования

## Технологии

- HTML5
- CSS3
- JavaScript

## Лицензия

MIT
```

## 🔒 .gitignore файл

```
# Система
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp

# Ноды
node_modules/
package-lock.json

# Зависимости
dist/
build/
```

## 📊 Коммиты в этом проекте

```bash
git commit -m "Initial commit - проект создан"
git commit -m "Add navbar and hero section"
git commit -m "Add contact form"
git commit -m "Implement JavaScript functionality"
git commit -m "Fix responsive design"
git commit -m "Update documentation"
```

## 🎯 Содержание этого сайта

### Секции

1. **Header** - Заголовок и описание
2. **Navbar** - Навигационное меню
3. **About** - О проекте
4. **Features** - Основные возможности
5. **GitHub** - Инструкция по публикации
6. **Feedback** - Форма обратной связи
7. **Footer** - Нижний колонтитул

### JavaScript функциональность

- Плавная прокрутка к якорям
- Активизация навигации при прокрутке
- Обработка формы обратной связи
- Логирование в консоль

## 💡 Советы

### Для коммитов

1. Пишите понятные сообщения
2. Один коммит = одна логическая задача
3. Используйте present tense ("Add feature", не "Added feature")
4. Начинайте с глагола (Add, Fix, Update, Remove)

### Для публикации

1. Удостоверьтесь, что все работает локально
2. Протестируйте в разных браузерах
3. Проверьте адаптивность
4. Убедитесь, что все ссылки работают

### Для GitHub

1. Делайте репозиторий публичным
2. Добавляйте подробный README
3. Используйте темы (Topics) для поиска
4. Добавляйте лицензию

## 🔗 Полезные ссылки

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [GitHub Pages](https://pages.github.com/)
- [Markdown Guide](https://www.markdownguide.org/)

## 🖥️ Локальное тестирование

Для локального сервера используйте:

```bash
# Python 3
python -m http.server 8000

# Node.js (если установлен)
npx http-server

# VS Code Live Server
# Расширение "Live Server"
```

Затем откройте: `http://localhost:8000`

## ✅ Чек-лист для публикации

- [ ] Код протестирован локально
- [ ] Все файлы добавлены в git
- [ ] Коммиты имеют понятные сообщения
- [ ] Репозиторий создан на GitHub
- [ ] Файлы отправлены (git push)
- [ ] GitHub Pages включен в настройках
- [ ] Сайт доступен по ссылке
- [ ] README документирован
- [ ] Все ссылки работают
- [ ] Нет консольных ошибок

## 📸 Проверка результата

После публикации посетите:
`https://username.github.io/practika-6-github-deploy/`

И убедитесь, что:
- Страница загружается
- Стили применены
- JavaScript работает
- Форма функционирует

---

**Статус:** ✅ Завершено и опубликовано
