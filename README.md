# B2B Blog — тестовое задание

Простой блог со статьями и комментариями: Laravel REST API + React (Vite), запуск одной командой в Docker. Тестовое задание для b2b.polis.online.

---

## Что внутри

- **Backend** — Laravel, REST API для статей и комментариев (без авторизации).
- **Frontend** — React (Vite), три страницы: список статей, просмотр статьи с комментариями, форма новой статьи.
- **Docker** — Nginx отдаёт собранный фронт и проксирует `/api` в PHP-FPM; отдельно MySQL.

---

## API

Список статей: **GET** `/api/articles` — пагинация по 10 штук.

Одна статья с комментариями: **GET** `/api/articles/{id}`.

Создать статью: **POST** `/api/articles`, в теле JSON: `title`, `content`. Обновить: **PUT** или **PATCH** `/api/articles/{id}`. Удалить: **DELETE** `/api/articles/{id}`.

Добавить комментарий: **POST** `/api/articles/{id}/comments`, в теле: `author_name`, `content`.

Примеры (если есть `curl` и `jq`):

```bash
# Список статей
curl -s http://localhost:8080/api/articles | jq

# Одна статья
curl -s http://localhost:8080/api/articles/1 | jq

# Создать статью
curl -s -X POST http://localhost:8080/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","content":"My first post"}' | jq

# Добавить комментарий
curl -s -X POST http://localhost:8080/api/articles/1/comments \
  -H "Content-Type: application/json" \
  -d '{"author_name":"Ivan","content":"Nice!"}' | jq
```

---

## Запуск через Docker

1. Убедись, что **Docker Desktop** запущен (и используется Linux-контейнеры).
2. В корне проекта:

```bash
docker compose up -d --build
```

Приложение откроется на **http://localhost:8080**.

При первом запуске контейнер `app` сам выполнит миграции и сидер (появятся 5 тестовых статей с комментариями).

Полезные команды:

```bash
# Логи бэкенда (миграции, ошибки)
docker compose logs -f app

# Остановить и удалить контейнеры и том БД
docker compose down -v
```

---

## Локальный запуск (без Docker)

### Backend

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --port=8000
```

### Frontend

В другом терминале:

```bash
cd frontend
npm install
npm run dev
```

Фронт будет на своём порту (обычно 5173), а запросы к `/api` Vite проксирует на `http://localhost:8000` (настройка в `frontend/vite.config.ts`).

---

## Миграции и сидеры (если нужно повторить)

Локально:

```bash
cd backend
php artisan migrate:fresh --seed
```

В Docker (зайти в контейнер и выполнить там):

```bash
docker compose exec app php artisan migrate:fresh --seed
```

Сидер создаёт 5 статей с комментариями (без Faker, фиксированный текст).

---

## Время на выполнение задания

Укажи своё фактическое время при отправке тестового (например: «около 4 часов»).
