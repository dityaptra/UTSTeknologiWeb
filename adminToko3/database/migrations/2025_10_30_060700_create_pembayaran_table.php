<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Jalankan migrasi.
     */
    public function up(): void
    {
        Schema::create('pembayaran', function (Blueprint $table) {
            $table->id('pembayaran_id');
            $table->unsignedBigInteger('tagihan_id');
            $table->foreign('tagihan_id')
                ->references('tagihan_id')
                ->on('tagihan')
                ->onDelete('cascade');

            $table->date('tgl_bayar')->nullable();
            $table->decimal('jumlah', 12, 2);
            $table->enum('status', ['pending', 'selesai'])->default('pending');

            $table->foreignId('payment_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();
        });
    }


    /**
     * Batalkan migrasi.
     */
    public function down(): void
    {
        Schema::dropIfExists('pembayaran');
    }
};
