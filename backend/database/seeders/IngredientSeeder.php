<?php

namespace Database\Seeders;

use App\Enums\IngredientCategory;
use App\Models\Ingredient;
use Illuminate\Database\Seeder;

class IngredientSeeder extends Seeder
{
    public function run(): void
    {
        $ingredients = [
            // dough
            ['category' => IngredientCategory::Dough, 'name' => 'くも生地', 'name_fragment' => 'くもの'],
            ['category' => IngredientCategory::Dough, 'name' => 'お月様生地', 'name_fragment' => 'おつきさまの'],
            ['category' => IngredientCategory::Dough, 'name' => 'おほしさま生地', 'name_fragment' => 'おほしさまの'],
            ['category' => IngredientCategory::Dough, 'name' => 'にじ生地', 'name_fragment' => 'にじの', 'is_limited' => true],

            // shape
            ['category' => IngredientCategory::Shape, 'name' => 'ユニコーン型', 'name_fragment' => 'ユニコーンの'],
            ['category' => IngredientCategory::Shape, 'name' => 'ドラゴン型', 'name_fragment' => 'ドラゴンの'],
            ['category' => IngredientCategory::Shape, 'name' => 'ハート型', 'name_fragment' => 'ハートの'],
            ['category' => IngredientCategory::Shape, 'name' => 'おほしさま型', 'name_fragment' => 'ほしがたの'],

            // sauce
            ['category' => IngredientCategory::Sauce, 'name' => 'ギャラクシーソース', 'name_fragment' => 'ギャラクシーの', 'is_limited' => true],
            ['category' => IngredientCategory::Sauce, 'name' => 'はちみつソース', 'name_fragment' => 'はちみつの'],
            ['category' => IngredientCategory::Sauce, 'name' => 'トマトソース', 'name_fragment' => 'トマトの'],
            ['category' => IngredientCategory::Sauce, 'name' => 'ベリーソース', 'name_fragment' => 'ベリーの'],

            // topping
            ['category' => IngredientCategory::Topping, 'name' => '星チーズ', 'name_fragment' => 'ほしチーズの'],
            ['category' => IngredientCategory::Topping, 'name' => 'いちごマシュマロ', 'name_fragment' => 'いちごマシュマロの'],
            ['category' => IngredientCategory::Topping, 'name' => 'ドラゴンベーコン', 'name_fragment' => 'ドラゴンベーコンの'],
            ['category' => IngredientCategory::Topping, 'name' => 'にじいろスプリンクル', 'name_fragment' => 'スプリンクルの', 'is_limited' => true],
        ];

        foreach ($ingredients as $ingredient) {
            Ingredient::create([
                'is_limited' => false,
                ...$ingredient,
            ]);
        }
    }
}
