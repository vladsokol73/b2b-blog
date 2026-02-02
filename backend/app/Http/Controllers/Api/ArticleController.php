<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ArticleDetailResource;
use App\Http\Resources\ArticleResource;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/**
 * API для статей блога: список, просмотр, создание, обновление, удаление.
 * Авторизация не требуется (по ТЗ).
 */
class ArticleController extends Controller
{
    /**
     * Список статей с пагинацией (по 10 на страницу).
     * В ответе: id, заголовок, краткий отрывок, дата.
     */
    public function index(): AnonymousResourceCollection
    {
        $articles = Article::query()
            ->latest()
            ->paginate(10);

        return ArticleResource::collection($articles);
    }

    /**
     * Одна статья по id + комментарии (новые сверху).
     */
    public function show(Article $article): ArticleDetailResource
    {
        $article->load(['comments' => fn ($q) => $q->latest()]);

        return new ArticleDetailResource($article);
    }

    /**
     * Создать статью. Тело: title, content.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $article = Article::query()->create($validated);

        return (new ArticleDetailResource($article))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Обновить статью. Можно передать только title или только content.
     */
    public function update(Request $request, Article $article): ArticleDetailResource
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'content' => ['sometimes', 'required', 'string'],
        ]);

        $article->fill($validated)->save();

        return new ArticleDetailResource($article);
    }

    /**
     * Удалить статью (комментарии удалятся каскадно).
     */
    public function destroy(Article $article): JsonResponse
    {
        $article->delete();

        return response()->noContent();
    }
}
