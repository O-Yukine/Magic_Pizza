<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Like;
use App\Models\Order;
use Illuminate\Http\Request;

class LikeController extends Controller
{
    public function store(Request $request, Order $order)
    {
        abort_unless($order->is_public, 403);

        Like::firstOrCreate([
            'user_id' => $request->user()->id,
            'order_id' => $order->id,
        ]);

        return response()->json(null, 204);
    }

    public function destroy(Request $request, Order $order)
    {
        Like::where('user_id', $request->user()->id)
            ->where('order_id', $order->id)
            ->delete();

        return response()->json(null, 204);
    }
}
