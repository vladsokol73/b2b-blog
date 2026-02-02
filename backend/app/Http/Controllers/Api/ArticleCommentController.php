<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CommentResource;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * API для комментариев к статье: добавление нового комментария.
 * Авторизация не требуется — достаточно указать имя автора в теле запроса.
 */
class ArticleCommentController extends Controller
{
    /**
     * Добавить комментарий к статье.
     * Тело: author_name, content.
     */
    public function store(Request $request, Article $article): JsonResponse
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $comment = $article->comments()->create($validated);

        return (new CommentResource($comment))
            ->response()
            ->setStatusCode(201);
    }
}
