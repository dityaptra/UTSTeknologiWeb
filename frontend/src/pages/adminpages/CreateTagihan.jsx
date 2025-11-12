import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../../utils/apiClient";
import Notiflix from "notiflix";
import { Search, ArrowLeft, Save, FileText, User, DollarSign, CheckCircle2 } from "lucide-react";

export default function CreateTagihan() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nik: "",
    nama: "",
    iuran: "",
    dedosan: "",
    peturunan: "",
  });

  const [loading, setLoading] = useState(false);
  const [searchSuccess, setSearchSuccess] = useState(false);

  const handleBack = () => {
    const hasData = formData.nik || formData.dedosan || formData.peturunan;

    if (hasData) {
      Notiflix.Confirm.show(
        "Konfirmasi Kembali",
        "Apakah Anda yakin ingin kembali? Data yang belum disimpan akan hilang.",
        "Ya, Kembali",
        "Batal",
        () => {
          navigate("/admin-tagihan");
        },
        () => {
          Notiflix.Notify.info("Tetap di halaman ini");
        },
        {
          width: "320px",
          borderRadius: "8px",
          titleColor: "#6b7280",
          okButtonBackground: "#6b7280",
          okButtonColor: "#fff",
          cancelButtonBackground: "#4f46e5",
          cancelButtonColor: "#fff",
        }
      );
    } else {
      navigate("/admin-tagihan");
    }
  };

  const handleNikSearch = async () => {
    if (!formData.nik) {
      Notiflix.Notify.warning("NIK belum diisi");
      return;
    }

    setLoading(true);

    try {
      const res = await apiClient.get(`/data-krama/search?nik=${formData.nik}`);

      if (res.data && res.data.length > 0) {
        const krama = res.data[0];

        let iuranValue = 0;
        switch (krama.status) {
          case "krama_desa":
            iuranValue = 100000;
            break;
          case "krama_tamiu":
          case "tamiu":
            iuranValue = 150000;
            break;
          default:
            iuranValue = 100000;
        }

        setFormData({
          ...formData,
          nama: krama.nama,
          iuran: iuranValue,
        });

        setSearchSuccess(true);
        Notiflix.Notify.success("Data Krama ditemukan!");
      } else {
        setFormData({
          ...formData,
          nama: "",
          iuran: "",
        });
        setSearchSuccess(false);
        Notiflix.Notify.failure("NIK tidak ditemukan di database");
      }
    } catch (err) {
      console.error("Gagal mencari NIK:", err);
      setFormData({
        ...formData,
        nama: "",
        iuran: "",
      });
      setSearchSuccess(false);
      Notiflix.Notify.failure("Terjadi kesalahan saat mencari NIK");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nama) {
      Notiflix.Notify.warning(
        "Harap cari dan pastikan NIK valid sebelum menyimpan"
      );
      return;
    }

    Notiflix.Confirm.show(
      "Konfirmasi Simpan",
      `Apakah Anda yakin ingin menyimpan tagihan atas nama ${formData.nama}?`,
      "Ya, Simpan",
      "Batal",
      async () => {
        Notiflix.Loading.standard("Menyimpan data...");

        try {
          await apiClient.post("/tagihan", formData);

          Notiflix.Loading.remove();
          Notiflix.Notify.success("Tagihan berhasil disimpan!");

          setFormData({
            nik: "",
            nama: "",
            iuran: "",
            dedosan: "",
            peturunan: "",
          });
          setSearchSuccess(false);

          setTimeout(() => {
            navigate("/admin-tagihan");
          }, 1000);
        } catch (err) {
          console.error("Gagal simpan:", err);
          Notiflix.Loading.remove();
          Notiflix.Notify.failure(
            "Gagal menyimpan tagihan. Periksa koneksi backend"
          );
        }
      },
      () => {
        Notiflix.Notify.info("Penyimpanan dibatalkan");
      },
      {
        width: "320px",
        borderRadius: "8px",
        titleColor: "#4f46e5",
        okButtonBackground: "#4f46e5",
        okButtonColor: "#fff",
        cancelButtonBackground: "#6b7280",
        cancelButtonColor: "#fff",
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Bar */}
      <div className="bg-white shadow-sm border-b-2 border-indigo-500">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-2 rounded-xl">
              <FileText size={24} className="text-indigo-600" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-800">Buat Tagihan Baru</h1>
              <p className="text-sm text-gray-500">Tambahkan data tagihan untuk krama</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Progress Indicator */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${searchSuccess ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                  {searchSuccess ? <CheckCircle2 size={18} /> : '1'}
                </div>
                <span className="text-sm font-medium text-gray-700">Cari Data Krama</span>
              </div>
              <div className="flex-1 mx-4 h-0.5 bg-slate-200"></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${searchSuccess ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-500'}`}>
                  2
                </div>
                <span className={`text-sm font-medium ${searchSuccess ? 'text-gray-700' : 'text-gray-400'}`}>Isi Detail Tagihan</span>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Section 1: Data Krama */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <User size={20} className="text-indigo-600" />
                <h3 className="text-lg font-bold text-gray-800">Data Krama</h3>
              </div>

              <div className="space-y-4">
                {/* Input NIK dengan search */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    NIK <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={formData.nik}
                      onChange={(e) => {
                        setFormData({ ...formData, nik: e.target.value });
                        setSearchSuccess(false);
                      }}
                      placeholder="Masukkan 16 digit NIK"
                      className="flex-1 border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                      required
                      maxLength={16}
                    />
                    <button
                      type="button"
                      onClick={handleNikSearch}
                      disabled={loading || !formData.nik}
                      className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium shadow-sm transition-all duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
                    >
                      <Search size={18} />
                      {loading ? "Mencari..." : "Cari"}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">Masukkan NIK dan klik tombol Cari untuk mengisi data otomatis</p>
                </div>

                {/* Nama - Auto filled */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.nama}
                      readOnly
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 bg-slate-50 text-gray-600"
                      placeholder="Akan terisi otomatis setelah NIK ditemukan"
                    />
                    {searchSuccess && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle2 size={20} className="text-emerald-600" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Iuran - Auto filled */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Iuran Pokok
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                      Rp
                    </div>
                    <input
                      type="text"
                      value={formData.iuran ? Number(formData.iuran).toLocaleString("id-ID") : ""}
                      readOnly
                      className="w-full border-2 border-slate-200 rounded-xl pl-12 pr-4 py-3 bg-slate-50 text-gray-600 font-medium"
                      placeholder="0"
                    />
                    {searchSuccess && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle2 size={20} className="text-emerald-600" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">Ditentukan berdasarkan status krama (Krama Desa: Rp 100.000, Krama Tamiu: Rp 150.000, Tamiu: Rp 150.000)</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-200 my-6"></div>

            {/* Section 2: Detail Tagihan */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign size={20} className="text-purple-600" />
                <h3 className="text-lg font-bold text-gray-800">Detail Tagihan Tambahan</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Dedosan */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Dedosan <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                      Rp
                    </div>
                    <input
                      type="number"
                      value={formData.dedosan}
                      onChange={(e) =>
                        setFormData({ ...formData, dedosan: e.target.value })
                      }
                      className="w-full border-2 border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                      placeholder=""
                      required
                      min="0"
                    />
                  </div>
                </div>

                {/* Peturunan */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Peturunan <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                      Rp
                    </div>
                    <input
                      type="number"
                      value={formData.peturunan}
                      onChange={(e) =>
                        setFormData({ ...formData, peturunan: e.target.value })
                      }
                      className="w-full border-2 border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
                      placeholder=""
                      required
                      min="0"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Total Summary */}
            {(formData.iuran || formData.dedosan || formData.peturunan) && (
              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-700">Total Tagihan:</span>
                  <span className="text-2xl font-bold text-indigo-700">
                    Rp {(Number(formData.iuran || 0) + Number(formData.dedosan || 0) + Number(formData.peturunan || 0)).toLocaleString("id-ID")}
                  </span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white rounded-xl py-3 font-semibold shadow-md transition-all duration-200 hover:bg-indigo-700"
              >
                <ArrowLeft size={18} />
                Kembali
              </button>
              <button
                type="submit"
                disabled={!searchSuccess}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white rounded-xl py-3 font-semibold shadow-md transition-all duration-200 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                <Save size={18} />
                Simpan Tagihan
              </button>
            </div>

            {!searchSuccess && (
              null
            )}
          </form>
        </div>
      </div>
    </div>
  );
}