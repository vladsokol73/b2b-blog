<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

/**
 * Статья в списке: id, заголовок, короткий отрывок (200 символов), дата.
 */
class ArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'excerpt' => Str::limit((string) $this->content, 200),
            'created_at' => optional($this->created_at)->toISOString(),
        ];
    }
}
