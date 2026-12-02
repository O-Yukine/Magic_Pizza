<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $orders = Order::where('is_public', true)
            ->with(['dough', 'shape', 'sauce', 'toppings', 'user'])
            ->withCount('likes')
            ->withExists(['likes as is_liked_by_me' => function ($query) use ($userId) {
                $query->where('user_id', $userId);
            }])
            ->latest()
            ->paginate();

        return OrderResource::collection($orders);
    }
}
