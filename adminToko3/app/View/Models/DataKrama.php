<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DataKrama extends Model
{
    use HasFactory;

    // pastikan tabelnya sesuai dengan database kamu
    protected $table = 'data_krama';

    // jika primary key-nya bukan "id", tambahkan ini
    protected $primaryKey = 'krama_id';

    // jika tidak pakai increment
    public $incrementing = true;

    // jika kolom created_at & updated_at ada
    public $timestamps = true;

    // kolom yang boleh diisi mass assignment
    protected $fillable = [
        'nik',
        'nama',
        'gender',
        'status',
        'banjar_id'
    ];
}
