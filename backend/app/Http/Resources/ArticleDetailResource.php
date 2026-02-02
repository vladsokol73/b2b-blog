<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Полная статья для страницы просмотра: id, заголовок, текст, дата, массив комментариев.
 */
class ArticleDetailResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'content' => $this->content,
            'created_at' => optional($this->created_at)->toISOString(),
            'comments' => CommentResource::collection($this->whenLoaded('comments')),
        ];
    }
}
