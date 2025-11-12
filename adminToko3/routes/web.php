<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

// Halaman utama
Route::get('/', function () {
    return view('frontpage.landingpage');
});
Route::delete('/product/bulk-delete', [ProductController::class, 'bulkDelete'])
    ->name('product.bulkDelete');

Route::post('/product/bulk-publish', [ProductController::class, 'bulkPublish'])
    ->name('product.bulkPublish');

Route::post('/product/bulk-unpublish', [ProductController::class, 'bulkUnpublish'])
    ->name('product.bulkUnpublish');
// Resource CRUD Product (harus ditulis setelah bulk-delete)
Route::resource('product', ProductController::class);
// Dashboard (hanya untuk user login)
Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');
// Routes untuk profile (user login)
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Route bawaan Laravel Breeze
require __DIR__ . '/auth.php';
