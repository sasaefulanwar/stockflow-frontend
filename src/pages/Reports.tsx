import { useState } from "react";
import axiosClient from "../api/axiosClient";

const Reports = () => {
  const [loadingStock, setLoadingStock] = useState(false);
  const [loadingPO, setLoadingPO] = useState(false);

  const downloadReport = async (type: "stock" | "po") => {
    if (type === "stock") setLoadingStock(true);
    else setLoadingPO(true);

    try {
      // 💡 PENTING: responseType wajib 'blob' supaya axios tahu ini kiriman file binary/stream
      const response = await axiosClient.get(`/api/v1/reports/${type}`, {
        responseType: "blob",
      });

      // Trick manipulasi DOM buat ngetrigger otomatis download file di browser
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;

      const dateStr = new Date().toISOString().split("T")[0].replace(/-/g, "");
      link.setAttribute(
        "download",
        `Laporan_${type.toUpperCase()}_${dateStr}.csv`,
      );

      document.body.appendChild(link);
      link.click();

      // Bersihkan memory browser setelah selesai unduh
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(`Gagal mengunduh laporan ${type}`, err);
      alert(
        "Gagal mengunduh laporan. Pastikan Anda masuk sebagai OWNER atau ADMIN.",
      );
    } finally {
      if (type === "stock") setLoadingStock(false);
      else setLoadingPO(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* 📊 HEADER CONTAINER */}
      <div className="card-brutal bg-white">
        <h2 className="text-3xl font-heading font-bold text-pop-dark uppercase tracking-tight">
          📊 Pusat Laporan & Ekspor Data
        </h2>
        <p className="text-gray-600 mt-2 font-medium">
          Unduh seluruh ringkasan data bisnis lo dalam format CSV yang
          kompatibel langsung dengan Microsoft Excel atau Google Sheets.
        </p>
      </div>

      {/* ⚡ GRID CARDS LAPORAN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* CARD 1: LAPORAN STOK */}
        <div className="bg-pop-yellow border-[3px] border-pop-dark p-6 shadow-brutal flex flex-col justify-between h-64 hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform">
          <div>
            <h3 className="font-heading font-bold text-2xl uppercase border-b-2 border-pop-dark pb-2 mb-3">
              📦 Laporan Stok Gudang
            </h3>
            <p className="font-medium text-pop-dark">
              Mengekspor seluruh data sisa kuantitas produk, kode SKU, beserta
              lokasi cabang/gudang penyimpanan secara real-time.
            </p>
          </div>
          <button
            onClick={() => downloadReport("stock")}
            disabled={loadingStock}
            className="w-full bg-white text-pop-dark btn-brutal uppercase tracking-wider text-sm font-bold mt-4"
          >
            {loadingStock ? "Mengekstrak data..." : "📥 Unduh CSV Laporan Stok"}
          </button>
        </div>

        {/* CARD 2: LAPORAN PURCHASE ORDER */}
        <div className="bg-pop-cyan border-[3px] border-pop-dark p-6 shadow-brutal flex flex-col justify-between h-64 hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform">
          <div>
            <h3 className="font-heading font-bold text-2xl uppercase border-b-2 border-pop-dark pb-2 mb-3">
              🛒 Laporan Transaksi PO
            </h3>
            <p className="font-medium text-pop-dark">
              Mengekspor seluruh riwayat dokumen Purchase Order ke supplier,
              mencakup nilai total pengeluaran transaksi belanja, tanggal,
              hingga status akhirnya.
            </p>
          </div>
          <button
            onClick={() => downloadReport("po")}
            disabled={loadingPO}
            className="w-full bg-white text-pop-dark btn-brutal uppercase tracking-wider text-sm font-bold mt-4"
          >
            {loadingPO ? "Mengekstrak data..." : "📥 Unduh CSV Laporan PO"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
