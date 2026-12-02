<?php

namespace App\Http\Requests;

use App\Enums\IngredientCategory;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateIngredientRequest extends FormRequest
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
            'category' => ['sometimes', Rule::enum(IngredientCategory::class)],
            'name' => ['sometimes', 'string', 'max:255'],
            'name_fragment' => ['sometimes', 'string', 'max:255'],
            'image_path' => ['nullable', 'string', 'max:255'],
            'is_limited' => ['sometimes', 'boolean'],
        ];
    }
}
