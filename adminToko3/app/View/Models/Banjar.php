<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Banjar extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama_banjar',
        // tambahkan kolom lain sesuai kebutuhan
    ];

    public function dataKramas()
    {
        return $this->hasMany(DataKrama::class);
    }
}
