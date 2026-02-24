<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('name');              // Customer ka naam
            $table->string('phone');             // Mobile number
            $table->text('address');             // Delivery Address
            $table->integer('total_price');      // Total Bill Amount
            $table->json('cart_items');          // Cart ke saare items (Array format mein)
            $table->timestamps();                // Order ka time aur date
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
