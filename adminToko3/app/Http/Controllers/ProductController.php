<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query()->with('category');

        // 🔹 Filter kategori (jika dipilih)
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // 🔍 Filter pencarian: hanya berdasarkan nama produk
        if ($request->filled('keyword')) {
            $keyword = trim($request->keyword);
            $query->where(function ($q) use ($keyword) {
                $q->where('name', 'like', '%' . $keyword . '%');
            });
        }

        // 🔢 Pagination (default: 5 per halaman)
        $limit = $request->get('limit', 5);
        $products = $query->paginate($limit);

        return response()->json([
            'data' => ProductResource::collection($products),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ]
        ]);
    }



    public function create()
    {
        $title = "Input Produk";
        $categories = Category::all();
        return view('admin.formproduct', compact('title', 'categories'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:150',
            'price'       => 'required|numeric|min:0',
            'stock'       => 'required|integer|min:0',
            'category_id' => 'nullable|exists:categories,category_id',
            'description' => 'nullable|string',
            'img'         => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        // Jika ada file gambar, simpan ke storage/app/public/products
        if ($request->hasFile('img')) {
            $path = $request->file('img')->store('products', 'public');
            $validated['img'] = $path;
        }

        $validated['slug'] = Str::slug($validated['name']);
        $product = Product::create($validated);

        return redirect()
            ->route('product.index')
            ->with('success', "Produk <strong>{$product->name}</strong> berhasil ditambahkan!");
    }

    public function edit($id)
    {
        $title = "Edit Produk";

        // Ambil produk berdasarkan ID
        $product = Product::findOrFail($id);

        // Ambil semua kategori untuk dropdown
        $categories = Category::all();

        // Tampilkan view form edit produk
        return view('admin.editproduct', compact('title', 'product', 'categories'));
    }

    public function update(Request $request, $id)
    {
        // Validasi data yang dikirim dari form edit
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'nullable|exists:categories,category_id',
            'img' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'description' => 'nullable|string|max:500',
        ]);

        // Cari produk berdasarkan ID
        $product = Product::findOrFail($id);

        // Update data dasar
        $product->name = $validated['name'];
        $product->price = $validated['price'];
        $product->stock = $validated['stock'];
        $product->category_id = $validated['category_id'] ?? null;
        $product->description = $validated['description'] ?? null;

        // Jika ada gambar baru, hapus gambar lama dan simpan yang baru
        if ($request->hasFile('img')) {
            if ($product->img && Storage::disk('public')->exists($product->img)) {
                Storage::disk('public')->delete($product->img);
            }
            $path = $request->file('img')->store('products', 'public');
            $validated['img'] = $path;
        }

        if (isset($validated['name'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }

        $product->update($validated);

        return response()->json([
            'message' => 'Product updated successfully',
            'data' => new ProductResource($product)
        ]);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);

        if ($product->img && Storage::disk('public')->exists($product->img)) {
            Storage::disk('public')->delete($product->img);
        }

        $product->delete();

        return redirect()
            ->route('product.index')
            ->with('success', "Produk <strong>{$product->name}</strong> berhasil dihapus!");
    }

    public function bulkDelete(Request $request)
    {
        // Pastikan ada data ID yang dikirim
        if (!$request->has('ids') || count($request->ids) === 0) {
            return redirect()->back()->with('error', 'Tidak ada produk yang dipilih untuk dihapus.');
        }

        // Hapus produk berdasarkan ID yang dicentang
        Product::whereIn('product_id', $request->ids)->delete();

        return redirect()->back()->with('success', 'Produk yang dipilih berhasil dihapus.');
    }

    public function bulkPublish(Request $request)
    {
        // Ambil semua ID dari input (bisa array atau JSON)
        $ids = $request->input('ids');

        // Jika datang dalam bentuk JSON string (karena dikirim JS)
        if (is_string($ids)) {
            $ids = json_decode($ids, true);
        }

        // Pastikan $ids adalah array dan tidak kosong
        if (!is_array($ids) || count($ids) === 0) {
            return redirect()->route('product.index')
                ->with('error', 'Tidak ada produk yang dipilih untuk dipublish.');
        }

        // Update semua product yang ID-nya ada dalam array
        Product::whereIn('product_id', $ids)
            ->update(['is_published' => 1]);

        return redirect()->route('product.index')
            ->with('success', 'Produk berhasil dipublish!');
    }

    public function bulkUnpublish(Request $request)
    {
        $ids = $request->input('ids');

        if (is_string($ids)) {
            $ids = json_decode($ids, true);
        }

        if (!is_array($ids) || count($ids) === 0) {
            return redirect()->route('product.index')
                ->with('error', 'Tidak ada produk yang dipilih untuk di-unpublish.');
        }

        Product::whereIn('product_id', $ids)
            ->update(['is_published' => 0]);

        return redirect()->route('product.index')
            ->with('success', 'Produk berhasil di-unpublish!');
    }

    public function landing()
    {
        $products = Product::where('is_published', true)->get();
        return view('frontpage.landingpage', compact('products'));
    }
}
