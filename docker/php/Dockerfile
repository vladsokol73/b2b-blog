# Сборка зависимостей Composer (без dev — для production-образа)
FROM composer:2 AS vendor
WORKDIR /app
COPY backend/composer.json backend/composer.lock ./
RUN composer install --no-dev --prefer-dist --no-interaction --no-progress --no-scripts

# Финальный образ: PHP-FPM + расширения + приложение
FROM php:8.3-fpm-alpine
WORKDIR /var/www

# Расширения для Laravel и работы с MySQL
RUN apk add --no-cache icu-dev oniguruma-dev libzip-dev mariadb-client \
  && docker-php-ext-install pdo_mysql intl mbstring zip

# Код приложения и vendor из предыдущего этапа
COPY backend/ /var/www/
COPY --from=vendor /app/vendor /var/www/vendor

# Очищаем кэш провайдеров (чтобы не тянуть dev-пакеты из локального кэша) и пересобираем
RUN rm -f /var/www/bootstrap/cache/*.php \
  && php artisan package:discover --ansi || true

# Entrypoint: нормализуем переводы строк (CRLF → LF) и права
COPY docker/php/entrypoint.sh /entrypoint.sh
RUN sed -i 's/\r$//' /entrypoint.sh \
  && chmod +x /entrypoint.sh \
  && chown -R www-data:www-data /var/www/storage /var/www/bootstrap/cache

EXPOSE 9000
ENTRYPOINT ["/entrypoint.sh"]
