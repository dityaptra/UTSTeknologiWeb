<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tagihan extends Model
{
    use HasFactory;

    protected $table = 'tagihan';

    protected $primaryKey = 'tagihan_id';

    protected $fillable = [
        'nik',
        'iuran',
        'dedosan',
        'peturunan',
        'created_by',
        'krama_id',
        'tgl',
    ];

    public function dataKrama()
    {
        return $this->belongsTo(DataKrama::class, 'krama_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function pembayaran()
    {
        return $this->hasMany(Pembayaran::class, 'tagihan_id');
    }
}
