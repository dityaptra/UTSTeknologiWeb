<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BanjarSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('banjar')->delete();

        DB::table('banjar')->insert([
            ['id' => 1, 'nama' => 'Banjar Tengah', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 2, 'nama' => 'Banjar Timur', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
