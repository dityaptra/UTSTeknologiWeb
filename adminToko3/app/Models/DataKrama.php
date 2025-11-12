<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DataKrama extends Model
{
    use HasFactory;

    protected $table = 'data_krama';

    protected $primaryKey = 'krama_id';

    protected $fillable = [
        'nik',
        'nama',
        'gender',
        'status',
        'banjar_id',
    ];

    public function banjar()
    {
        return $this->belongsTo(Banjar::class, 'id');
    }

    public function tagihan()
    {
        return $this->hasMany(Tagihan::class, 'krama_id');
    }
}
