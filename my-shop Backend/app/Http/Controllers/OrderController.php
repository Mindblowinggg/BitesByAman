<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    // 1. Naya order save karna (Checkout page se React call karega) - POST
    public function store(Request $request)
    {
        // Pura data aane ki checking (Validation)
        $request->validate([
            'name' => 'required|string',
            'phone' => 'required|string',
            'address' => 'required|string',
            'total_price' => 'required|numeric',
            'cart_items' => 'required|array'
        ]);

        // Database mein order create karna
        $order = Order::create([
            'name' => $request->name,
            'phone' => $request->phone,
            'address' => $request->address,
            'total_price' => $request->total_price,
            'cart_items' => $request->cart_items, // Ye array automatically JSON ban jayega (Model me set kiya tha)
        ]);

        return response()->json([
            'message' => 'Order placed successfully!',
            'order' => $order
        ], 201);
    }

    // 2. Saare orders lana (Admin panel ke liye) - GET
    public function index()
    {
        // Naya order sabse upar dikhane ke liye 'desc' lagaya hai
        $orders = Order::orderBy('created_at', 'desc')->get();

        return response()->json($orders);
    }
}
