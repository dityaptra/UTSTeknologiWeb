<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email',
            'address' => 'required|string',
            'payment_method' => 'required|string',
            'total_price' => 'required|numeric',
            'items' => 'required|array|min:1',
        ]);

        // Simulasikan penyimpanan pesanan
        // (nanti bisa diganti dengan model Order dan OrderItem)
        return response()->json([
            'message' => 'Pesanan berhasil disimpan!',
            'order' => $validated
        ], 201);
    }
}
