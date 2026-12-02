<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'なまえを にゅうりょくしてね',
            'email.required' => 'メールアドレスを にゅうりょくしてね',
            'email.email' => 'メールアドレスの かたちが ただしくないみたい',
            'email.unique' => 'この メールアドレスは もう つかわれているよ',
            'password.required' => 'パスワードを にゅうりょくしてね',
            'password.min' => 'パスワードは 8もじ いじょうで にゅうりょくしてね',
            'password.confirmed' => 'パスワードが いっちしていないよ。もういちど にゅうりょくしてね!',
        ];
    }
}
