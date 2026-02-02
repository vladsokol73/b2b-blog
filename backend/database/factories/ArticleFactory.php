<?php

namespace Database\Factories;

use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Article>
 */
class ArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->sentence(rand(4, 8));

        return [
            'title' => Str::limit($title, 255, ''),
            'content' => collect(range(1, rand(3, 8)))
                ->map(fn () => $this->faker->paragraph(rand(3, 6)))
                ->implode("\n\n"),
        ];
    }
}
