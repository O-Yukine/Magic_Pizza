<?php

namespace App\Models;

use App\Enums\IngredientCategory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['category', 'name', 'name_fragment', 'image_path', 'is_limited'])]
class Ingredient extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'category' => IngredientCategory::class,
            'is_limited' => 'boolean',
        ];
    }

    public function doughOrders(): HasMany
    {
        return $this->hasMany(Order::class, 'dough_id');
    }

    public function shapeOrders(): HasMany
    {
        return $this->hasMany(Order::class, 'shape_id');
    }

    public function sauceOrders(): HasMany
    {
        return $this->hasMany(Order::class, 'sauce_id');
    }

    public function toppingOrders(): BelongsToMany
    {
        return $this->belongsToMany(Order::class, 'order_toppings');
    }
}
