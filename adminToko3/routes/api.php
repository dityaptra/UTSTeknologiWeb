<?php

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\DataKramaController;
use App\Http\Controllers\Api\TagihanController;
use App\Http\Controllers\Api\PembayaranController;
use App\Http\Controllers\Api\CheckoutController;

// Autentikasi
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', function (Request $request) {
    $credentials = $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $user = User::where('email', $credentials['email'])->first();

    if (!$user || !Hash::check($credentials['password'], $user->password)) {
        return response()->json([
            'message' => 'Email atau password salah!'
        ], 401);
    }

    // Buat token API
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Login berhasil!',
        'token' => $token,
        'user' => $user
    ]);
});

Route::apiResource('products', ProductController::class);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // Pra UTS
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/categories', [CategoryController::class, 'index']);

    // UTS
    Route::get('/data-krama', [DataKramaController::class, 'index']);
    Route::get('/data-krama/search', [DataKramaController::class, 'searchByNik']);
    Route::get('/data-krama/{nik}', [DataKramaController::class, 'getByNik']);
    Route::get('/tagihan/search', [TagihanController::class, 'search']);
    Route::post('/pembayaran/selesai/{tagihan_id}', [TagihanController::class, 'updateStatusPembayaran']);

    // Hanya 1 endpoint checkout!
    Route::post('/checkout', [CheckoutController::class, 'checkout']);

    // Resource API lainnya
    Route::apiResource('data-krama', DataKramaController::class);
    Route::apiResource('tagihan', TagihanController::class);
    Route::apiResource('pembayaran', PembayaranController::class);
});