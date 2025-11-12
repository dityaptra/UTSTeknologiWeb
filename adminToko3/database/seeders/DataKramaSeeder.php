<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DataKramaSeeder extends Seeder
{
    /**
     * Jalankan seeder.
     */
    public function run(): void
    {
        DB::table('data_krama')->insert([
            [
                'nik' => '5101010101010001',
                'nama' => 'I Made Sujana',
                'gender' => 'Laki-laki',
                'status' => 'krama_desa',
                'banjar_id' => 1, // pastikan id banjar ini ada di tabel banjar
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'nik' => '5101010101010002',
                'nama' => 'Ni Luh Ayu Wulandari',
                'gender' => 'Perempuan',
                'status' => 'krama_tamiu',
                'banjar_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'nik' => '5101010101010003',
                'nama' => 'I Ketut Arta',
                'gender' => 'Laki-laki',
                'status' => 'tamiu',
                'banjar_id' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
