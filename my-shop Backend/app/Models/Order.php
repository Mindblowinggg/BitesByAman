<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    // Yahan hum allow kar rahe hain ki ye 5 cheezein database mein save ho sakti hain
    protected $fillable = [
        'name',
        'phone',
        'address',
        'total_price',
        'cart_items'
    ];

    // Laravel ko bata rahe hain ki 'cart_items' ek JSON (Array) hai, normal text nahi
    protected $casts = [
        'cart_items' => 'array',
    ];
}
