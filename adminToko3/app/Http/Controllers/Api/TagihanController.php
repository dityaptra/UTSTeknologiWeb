<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Tagihan;
use Illuminate\Http\Request;
use App\Models\DataKrama;
use App\Models\Pembayaran;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class TagihanController extends Controller
{
    public function index()
    {
        $tagihan = Tagihan::all();
        return response()->json($tagihan);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nik' => 'required|string',
            'iuran' => 'required|numeric',
            'dedosan' => 'required|numeric',
            'peturunan' => 'required|numeric',
        ]);

        // 🔍 Cek data krama berdasarkan NIK
        $krama = DataKrama::where('nik', $validated['nik'])->first();

        if (!$krama) {
            return response()->json(['message' => 'NIK tidak ditemukan'], 404);
        }

        // 🔒 Gunakan transaksi DB agar aman jika salah satu insert gagal
        DB::beginTransaction();

        try {
            // 🧾 Simpan data ke tabel tagihan
            $tagihan = Tagihan::create([
                'nik' => $validated['nik'],
                'iuran' => $validated['iuran'],
                'dedosan' => $validated['dedosan'],
                'peturunan' => $validated['peturunan'],
                'krama_id' => $krama->krama_id,
                'created_by' => auth::id(),
                'tgl' => now(),
            ]);

            // 💰 Hitung total jumlah pembayaran awal
            $totalJumlah = $tagihan->iuran + $tagihan->dedosan + $tagihan->peturunan;

            // 💳 Simpan otomatis ke tabel pembayaran
            Pembayaran::create([
                'tagihan_id' => $tagihan->tagihan_id,
                'tgl_bayar' => null, // belum dibayar
                'jumlah' => $totalJumlah,
                'status' => 'pending',
                'payment_by' => null,
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Tagihan berhasil disimpan',
                'data' => $tagihan
            ], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Gagal menyimpan tagihan atau pembayaran',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function search(Request $request)
    {
        $nik = $request->query('nik');
        $tagihan = Tagihan::where('nik', 'like', "%$nik%")->get();

        return response()->json($tagihan);
    }

    public function show($id)
    {
        $tagihan = Tagihan::with('dataKrama')->find($id);
        if (!$tagihan) {
            return response()->json(['message' => 'Tagihan tidak ditemukan'], 404);
        }

        return response()->json($tagihan, 200);
    }

    public function update(Request $request, $id)
    {
        $tagihan = Tagihan::find($id);
        if (!$tagihan) {
            return response()->json(['message' => 'Tagihan tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'krama_id' => 'required|exists:data_krama,id',
            'jumlah' => 'required|numeric|min:0',
            'tanggal' => 'required|date',
            'keterangan' => 'nullable|string|max:255',
        ]);

        $tagihan->update($validated);
        return response()->json([
            'message' => 'Tagihan berhasil diperbarui',
            'data' => $tagihan
        ], 200);
    }

    public function destroy($id)
    {
        $tagihan = Tagihan::find($id);
        if (!$tagihan) {
            return response()->json(['message' => 'Tagihan tidak ditemukan'], 404);
        }

        $tagihan->delete();
        return response()->json(['message' => 'Tagihan berhasil dihapus'], 200);
    }
}
