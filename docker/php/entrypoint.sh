#!/usr/bin/env sh
# Запуск приложения в контейнере: подготовка .env, ожидание MySQL, миграции + сидер, затем php-fpm.

set -e

cd /var/www

# Если .env нет — копируем из .env.docker или .env.example
if [ ! -f .env ]; then
  if [ -f .env.docker ]; then
    cp .env.docker .env
  elif [ -f .env.example ]; then
    cp .env.example .env
  fi
fi

# Ключ приложения (если ещё не задан)
php artisan key:generate --force >/dev/null 2>&1 || true

# Ждём, пока MySQL станет доступен (проверяем через PDO, без лишних клиентов)
echo "Waiting for MySQL..."
until php -r '
$host = getenv("DB_HOST") ?: "db";
$port = getenv("DB_PORT") ?: "3306";
$db = getenv("DB_DATABASE") ?: "blog";
$user = getenv("DB_USERNAME") ?: "blog";
$pass = getenv("DB_PASSWORD") ?: "blog";
try {
  new PDO("mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4", $user, $pass, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
  ]);
  exit(0);
} catch (Throwable $e) {
  exit(1);
}
' >/dev/null 2>&1; do
  sleep 1
done

# Миграции и тестовые данные
php artisan migrate --force --seed

# Запускаем PHP-FPM (он остаётся в foreground)
exec php-fpm
