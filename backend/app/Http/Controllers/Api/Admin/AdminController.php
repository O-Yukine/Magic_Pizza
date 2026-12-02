<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Http\Resources\UserResource;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function users(Request $request)
    {
        return UserResource::collection(User::paginate());
    }

    public function orders(Request $request)
    {
        $orders = Order::with(['user', 'dough', 'shape', 'sauce'])
            ->withCount('likes')
            ->latest()
            ->paginate();

        return OrderResource::collection($orders);
    }
}
