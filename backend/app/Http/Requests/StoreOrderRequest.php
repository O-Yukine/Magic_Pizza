<?php

namespace App\Http\Requests;

use App\Enums\IngredientCategory;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'dough_id' => ['required', Rule::exists('ingredients', 'id')->where('category', IngredientCategory::Dough->value)],
            'shape_id' => ['required', Rule::exists('ingredients', 'id')->where('category', IngredientCategory::Shape->value)],
            'sauce_id' => ['required', Rule::exists('ingredients', 'id')->where('category', IngredientCategory::Sauce->value)],
            'toppings' => ['sometimes', 'array'],
            'toppings.*' => ['integer', Rule::exists('ingredients', 'id')->where('category', IngredientCategory::Topping->value)],
        ];
    }
}
