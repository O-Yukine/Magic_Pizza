<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['user_id', 'dough_id', 'shape_id', 'sauce_id', 'pizza_name', 'is_public'])]
class Order extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'is_public' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function dough(): BelongsTo
    {
        return $this->belongsTo(Ingredient::class, 'dough_id');
    }

    public function shape(): BelongsTo
    {
        return $this->belongsTo(Ingredient::class, 'shape_id');
    }

    public function sauce(): BelongsTo
    {
        return $this->belongsTo(Ingredient::class, 'sauce_id');
    }

    public function toppings(): BelongsToMany
    {
        return $this->belongsToMany(Ingredient::class, 'order_toppings');
    }

    public function likes(): HasMany
    {
        return $this->hasMany(Like::class);
    }

    public function likedBy(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'likes');
    }
}
