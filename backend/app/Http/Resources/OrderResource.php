<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'pizza_name' => $this->pizza_name,
            'is_public' => $this->is_public,
            'dough' => new IngredientResource($this->whenLoaded('dough')),
            'shape' => new IngredientResource($this->whenLoaded('shape')),
            'sauce' => new IngredientResource($this->whenLoaded('sauce')),
            'toppings' => IngredientResource::collection($this->whenLoaded('toppings')),
            'user' => new UserResource($this->whenLoaded('user')),
            'likes_count' => $this->when(isset($this->likes_count), fn () => $this->likes_count),
            'is_liked_by_me' => $this->when(isset($this->is_liked_by_me), fn () => (bool) $this->is_liked_by_me),
            'created_at' => $this->created_at,
        ];
    }
}
