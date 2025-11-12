<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pembayaran;
use App\Models\Tagihan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PembayaranController extends Controller
{
    public function index()
    {
        $pembayaran = Pembayaran::with('tagihan.dataKrama')->get();
        return response()->json($pembayaran, 200);
    }

    /**
     * Saat tagihan dibuat, kolom payment_by masih kosong (NULL).
     * Jadi di sini payment_by tidak akan diisi dulu.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tagihan_id' => 'required|exists:tagihan,tagihan_id',
            'jumlah' => 'required|numeric|min:0',
        ]);

        $pembayaran = Pembayaran::create([
            'tagihan_id' => $validated['tagihan_id'],
            'jumlah' => $validated['jumlah'],
            'status' => 'pending',
            'payment_by' => null, // kosong dulu
        ]);

        return response()->json([
            'message' => 'Tagihan berhasil dibuat, menunggu pembayaran',
            'data' => $pembayaran
        ], 201);
    }

    /**
     * Method ini digunakan ketika user melakukan pembayaran.
     * Di sini payment_by akan diisi oleh user yang login.
     */
    public function update(Request $request, $id)
    {
        $pembayaran = Pembayaran::find($id);
        if (!$pembayaran) {
            return response()->json(['message' => 'Pembayaran tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'jumlah' => 'required|numeric|min:0',
            'tgl_bayar' => 'required|date',
        ]);

        $pembayaran->update([
            'tgl_bayar' => $validated['tgl_bayar'],
            'jumlah' => $validated['jumlah'],
            'status' => 'selesai',
            'payment_by' => Auth::id(), // user yang melakukan pembayaran
        ]);

        return response()->json([
            'message' => 'Pembayaran berhasil dilakukan',
            'data' => $pembayaran
        ], 200);
    }

    public function show($id)
    {
        $pembayaran = Pembayaran::with('tagihan.dataKrama')->find($id);
        if (!$pembayaran) {
            return response()->json(['message' => 'Pembayaran tidak ditemukan'], 404);
        }

        return response()->json($pembayaran, 200);
    }

    public function destroy($id)
    {
        $pembayaran = Pembayaran::find($id);
        if (!$pembayaran) {
            return response()->json(['message' => 'Pembayaran tidak ditemukan'], 404);
        }

        $pembayaran->delete();
        return response()->json(['message' => 'Pembayaran berhasil dihapus'], 200);
    }
}
