<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
// 👇 NAYA IMPORT: OrderController ko yahan link karna zaroori hai
use App\Http\Controllers\OrderController;

// Yeh line pehle se hogi, ise rehne dein
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// ==========================================
// API ROUTES FOR PRODUCTS (CRUD)
// ==========================================

Route::get('/products', [ProductController::class, 'index']);
Route::post('/products', [ProductController::class, 'store']);
Route::delete('/products/{id}', [ProductController::class, 'destroy']);
Route::put('/products/{id}', [ProductController::class, 'update']);


// ==========================================
// API ROUTES FOR ORDERS (Naya Section 👇)
// ==========================================

// 1. POST: Checkout page se naya order save karne ke liye
Route::post('/orders', [OrderController::class, 'store']);

// 2. GET: Admin dashboard mein saare orders dekhne ke liye
Route::get('/orders', [OrderController::class, 'index']);
