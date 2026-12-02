<?php

namespace App\Http\Requests;

use App\Enums\IngredientCategory;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreIngredientRequest extends FormRequest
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
            'category' => ['required', Rule::enum(IngredientCategory::class)],
            'name' => ['required', 'string', 'max:255'],
            'name_fragment' => ['required', 'string', 'max:255'],
            'image_path' => ['nullable', 'string', 'max:255'],
            'is_limited' => ['sometimes', 'boolean'],
        ];
    }
}
