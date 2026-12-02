<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Requests\UpdateOrderRequest;
use App\Http\Resources\OrderResource;
use App\Models\Ingredient;
use App\Models\Order;
use App\Services\PizzaNameGenerator;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = $request->user()->orders()
            ->with(['dough', 'shape', 'sauce', 'toppings'])
            ->withCount('likes')
            ->latest()
            ->paginate();

        return OrderResource::collection($orders);
    }

    public function store(StoreOrderRequest $request)
    {
        $dough = Ingredient::findOrFail($request->dough_id);
        $shape = Ingredient::findOrFail($request->shape_id);
        $sauce = Ingredient::findOrFail($request->sauce_id);

        $order = $request->user()->orders()->create([
            'dough_id' => $dough->id,
            'shape_id' => $shape->id,
            'sauce_id' => $sauce->id,
            'pizza_name' => PizzaNameGenerator::generate($dough, $shape, $sauce),
            'is_public' => false,
        ]);

        $order->toppings()->attach($request->input('toppings', []));

        return new OrderResource($order->load(['dough', 'shape', 'sauce', 'toppings']));
    }

    public function show(Request $request, Order $order)
    {
        $this->authorize('view', $order);

        $order->load(['dough', 'shape', 'sauce', 'toppings', 'user'])->loadCount('likes');

        return new OrderResource($order);
    }

    public function update(UpdateOrderRequest $request, Order $order)
    {
        $this->authorize('update', $order);

        $order->update($request->validated());

        return new OrderResource($order->load(['dough', 'shape', 'sauce', 'toppings']));
    }

    public function destroy(Order $order)
    {
        $this->authorize('delete', $order);

        $order->delete();

        return response()->json(null, 204);
    }
}
