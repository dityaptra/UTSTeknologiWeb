<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tagihan extends Model
{
    use HasFactory;

    protected $table = 'tagihan';
    protected $primaryKey = 'tagihan_id';
    public $incrementing = true;
    protected $keyType = 'int';
    protected $fillable = [
        'nik',
        'iuran',
        'dedosan',
        'peturunan',
        'created_by',
        'krama_id',
        'tgl',
    ];

    // Relasi ke DataKrama
    public function dataKrama()
    {
        return $this->belongsTo(DataKrama::class, 'krama_id', 'krama_id');
    }

    // Relasi ke User (pembuat tagihan)
    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }

    // Relasi ke Pembayaran (1 tagihan = 1 pembayaran)
    public function pembayaran()
    {
        return $this->hasOne(Pembayaran::class, 'tagihan_id', 'tagihan_id');
    }
}
