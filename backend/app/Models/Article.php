<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Статья блога.
 *
 * @property int $id
 * @property string $title
 * @property string $content
 * @property \Carbon\Carbon $created_at
 * @property \Carbon\Carbon $updated_at
 */
class Article extends Model
{
    use HasFactory;

    /** Разрешённые для массового заполнения поля. */
    protected $fillable = [
        'title',
        'content',
    ];

    /** Комментарии к статье (сортировка — в контроллере). */
    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }
}
