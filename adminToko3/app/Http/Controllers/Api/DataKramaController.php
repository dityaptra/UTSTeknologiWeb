<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DataKrama;
use Illuminate\Http\Request;

class DataKramaController extends Controller
{
    /**
     * Menampilkan daftar data krama
     * atau mencari berdasarkan NIK jika parameter ?nik= disertakan.
     */
    public function index(Request $request)
    {
        if ($request->has('nik')) {
            $dataKrama = DataKrama::where('nik', $request->nik)->get();

            if ($dataKrama->isEmpty()) {
                return response()->json([
                    'message' => 'Data dengan NIK tersebut tidak ditemukan',
                    'data' => []
                ], 404);
            }

            return response()->json($dataKrama, 200);
        }

        $dataKrama = DataKrama::all();
        return response()->json($dataKrama);
    }

    public function searchByNik(Request $request)
    {
        $nik = $request->query('nik');

        if (!$nik) {
            return response()->json(['message' => 'Parameter NIK wajib diisi'], 400);
        }

        $data = DataKrama::where('nik', $nik)->first();

        if (!$data) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        return response()->json([$data]);
    }


    /**
     * Menyimpan data krama baru
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nik' => 'required|unique:data_krama,nik',
            'nama' => 'required|string|max:255',
            'gender' => 'required|in:L,P',
            'status' => 'required|string',
            'banjar_id' => 'required|exists:banjar,id',
        ]);

        $data = DataKrama::create($validated);
        return response()->json([
            'message' => 'Data krama berhasil ditambahkan',
            'data' => $data
        ], 201);
    }

    public function getByNik($nik)
    {
        $dataKrama = DataKrama::where('nik', $nik)->first();

        if (!$dataKrama) {
            return response()->json([
                'message' => 'Data krama tidak ditemukan.'
            ], 404);
        }

        // Tentukan iuran berdasarkan status
        $iuran = 0;
        switch ($dataKrama->status) {
            case 'krama_desa':
                $iuran = 100000;
                break;
            case 'krama_tamiu':
                $iuran = 150000;
                break;
            case 'tamiu':
                $iuran = 150000;
                break;
        }

        return response()->json($dataKrama);
    }


    /**
     * Menampilkan data krama berdasarkan ID
     */
    public function show($id)
    {
        $data = DataKrama::with('banjar')->find($id);
        if (!$data) {
            return response()->json(['message' => 'Data krama tidak ditemukan'], 404);
        }
        return response()->json($data, 200);
    }

    /**
     * Memperbarui data krama berdasarkan ID
     */
    public function update(Request $request, $id)
    {
        $data = DataKrama::find($id);
        if (!$data) {
            return response()->json(['message' => 'Data krama tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'nik' => 'required|unique:data_krama,nik,' . $data->id,
            'nama' => 'required|string|max:255',
            'gender' => 'required|in:L,P',
            'status' => 'required|string',
            'banjar_id' => 'required|exists:banjar,id',
        ]);

        $data->update($validated);
        return response()->json([
            'message' => 'Data krama berhasil diperbarui',
            'data' => $data
        ], 200);
    }

    /**
     * Menghapus data krama berdasarkan ID
     */
    public function destroy($id)
    {
        $data = DataKrama::find($id);
        if (!$data) {
            return response()->json(['message' => 'Data krama tidak ditemukan'], 404);
        }

        $data->delete();
        return response()->json(['message' => 'Data krama berhasil dihapus'], 200);
    }
}
