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
        Schema::create('data_krama', function (Blueprint $table) {
            $table->id('krama_id');
            $table->string('nik')->unique();
            $table->string('nama', 150);
            $table->enum('gender', ['Laki-laki', 'Perempuan']);
            $table->enum('status', ['krama_desa', 'krama_tamiu', 'tamiu']);
            $table->foreignId('banjar_id')->constrained('banjar')->onDelete('cascade'); 
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::disableForeignKeyConstraints();
        Schema::dropIfExists('data_krama');
        Schema::enableForeignKeyConstraints();
    }
};
