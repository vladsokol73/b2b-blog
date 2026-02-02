<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Comment;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

/**
 * Наполняет БД тестовыми статьями и комментариями (3–5 статей по ТЗ).
 * Без Faker — фиксированные данные, чтобы сидер работал и в production-образе (composer --no-dev).
 */
class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $articles = [
            [
                'title' => 'Как мы автоматизируем страховой B2B',
                'content' => "Короткий демонстрационный текст статьи.\n\nЗдесь мог бы быть ваш контент.",
                'comments' => [
                    ['author_name' => 'Иван', 'content' => 'Круто, спасибо!'],
                    ['author_name' => 'Мария', 'content' => 'Ждём продолжение.'],
                ],
            ],
            [
                'title' => 'REST API: базовые принципы',
                'content' => "Пример статьи про API.\n\nGET/POST/PUT/DELETE — и всё такое.",
                'comments' => [
                    ['author_name' => 'Павел', 'content' => 'Лаконично и понятно.'],
                ],
            ],
            [
                'title' => 'Laravel + React: быстрый старт',
                'content' => "Статья-заглушка.\n\nLaravel отвечает за API, React — за UI.",
                'comments' => [],
            ],
            [
                'title' => 'Комментарии без авторизации',
                'content' => "Пример с комментариями.\n\nСохранение: author_name + content.",
                'comments' => [
                    ['author_name' => 'Аноним', 'content' => 'Работает!'],
                ],
            ],
            [
                'title' => 'Docker Compose для локальной разработки',
                'content' => "Тут мы поднимаем MySQL, PHP-FPM и Nginx.\n\nА фронт собираем в образ Nginx.",
                'comments' => [
                    ['author_name' => 'DevOps', 'content' => 'Нормально.'],
                    ['author_name' => 'QA', 'content' => 'Проверено.'],
                ],
            ],
        ];

        foreach ($articles as $item) {
            $article = Article::query()->create([
                'title' => $item['title'],
                'content' => $item['content'],
            ]);

            foreach ($item['comments'] as $commentData) {
                Comment::query()->create([
                    'article_id' => $article->id,
                    'author_name' => $commentData['author_name'],
                    'content' => $commentData['content'],
                ]);
            }
        }
    }
}
