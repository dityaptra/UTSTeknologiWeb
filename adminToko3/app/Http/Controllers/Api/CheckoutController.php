<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Tagihan;
use App\Models\Pembayaran;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function checkout(Request $request)
    {
        $validated = $request->validate([
            'tagihan_ids' => 'required|array',
            'tagihan_ids.*' => 'required|integer',
            'payment_by' => 'required|integer',
        ]);

        try {
            DB::beginTransaction();

            // Ambil data tagihan
            $tagihan = DB::table('tagihan')
                ->whereIn('tagihan_id', $validated['tagihan_ids'])
                ->get();

            if ($tagihan->isEmpty()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tagihan tidak ditemukan',
                ], 404);
            }

            // Hitung total pembayaran
            $totalAmount = $tagihan->sum(function ($item) {
                return ($item->iuran ?? 0) + ($item->dedosan ?? 0) + ($item->peturunan ?? 0);
            });

            // Update data pembayaran yang sudah ada
            foreach ($validated['tagihan_ids'] as $tagihanId) {
                DB::table('pembayaran')
                    ->where('tagihan_id', $tagihanId)
                    ->update([
                        'tgl_bayar' => now(),
                        'status' => 'selesai',
                        'payment_by' => $validated['payment_by'],
                        'updated_at' => now(),
                    ]);
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Pembayaran berhasil diperbarui',
                'data' => [
                    'total_amount' => $totalAmount,
                    'status' => 'selesai',
                ],
            ], 200);
        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tagihan_ids' => 'required|array',
            'status' => 'required|string',
            'payment_by' => 'nullable|string',
        ]);

        foreach ($validated['tagihan_ids'] as $tagihanId) {
            $tagihan = Tagihan::find($tagihanId);

            if (!$tagihan) {
                return response()->json([
                    'message' => "Tagihan dengan ID {$tagihanId} tidak ditemukan"
                ], 404);
            }

            Pembayaran::updateOrCreate(
                ['tagihan_id' => $tagihanId],
                [
                    'status' => $validated['status'],
                    'tgl_bayar' => $validated['status'] === 'selesai' ? now() : null,
                    'payment_by' => Auth::id(),
                ]
            );
        }

        return response()->json([
            'message' => 'Checkout berhasil diproses.',
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'tagihan_ids' => 'required|array',
            'status' => 'required|string',
            'tgl_bayar' => 'nullable|date',
            'payment_by' => 'nullable|integer',
        ]);

        $userId = $validated['payment_by'] ?? Auth::id();

        $pembayarans = Pembayaran::whereIn('tagihan_id', $validated['tagihan_ids'])->get();

        if ($pembayarans->isEmpty()) {
            return response()->json([
                'message' => 'Tidak ada pembayaran yang cocok dengan tagihan yang dikirim.',
            ], 404);
        }

        foreach ($pembayarans as $pembayaran) {
            $pembayaran->update([
                'status' => $validated['status'],
                'tgl_bayar' => now(),
                'payment_by' => $userId,
            ]);
        }

        return response()->json([
            'message' => 'Pembayaran berhasil diperbarui.',
            'data' => $pembayarans,
        ]);
    }
}
