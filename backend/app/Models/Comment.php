<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Комментарий к статье.
 *
 * @property int $id
 * @property int $article_id
 * @property string $author_name
 * @property string $content
 * @property \Carbon\Carbon $created_at
 * @property \Carbon\Carbon $updated_at
 */
class Comment extends Model
{
    use HasFactory;

    /** Разрешённые для массового заполнения поля. */
    protected $fillable = [
        'article_id',
        'author_name',
        'content',
    ];

    /** Статья, к которой относится комментарий. */
    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }
}
