<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $primaryKey = 'product_id';

    protected $fillable = [
        'name',
        'description',
        'category_id',
        'price',
        'img',
        'stock',
        'slug',
        'is_published',
    ];

    // ✅ Accessor untuk men-generate URL gambar penuh
    public function getImageUrlAttribute()
    {
        // Jika img disimpan di storage (misalnya 'products/asusrog.jpg')
        if ($this->img && !str_starts_with($this->img, 'http')) {
            return asset('storage/' . $this->img);
        }

        // Jika sudah berupa URL lengkap (http://...)
        return $this->img;
    }

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id', 'category_id');
    }
}
