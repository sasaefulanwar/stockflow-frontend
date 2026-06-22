import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const InventoryList = () => {
  const [activeTab, setActiveTab] = useState<"stock" | "history">("stock");
  const [inventories, setInventories] = useState<any[]>([]);
  const [movements, setMovements] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData(activeTab);
  }, [activeTab]);

  const fetchData = async (tab: "stock" | "history") => {
    setLoading(true);
    try {
      if (tab === "stock") {
        const res = await axiosClient.get("/api/v1/inventory");
        setInventories(res.data.data || []);
      } else {
        const res = await axiosClient.get("/api/v1/inventory/movements");
        setMovements(res.data.data || []);
      }
    } catch (err) {
      toast.error("Gagal mengambil data inventory");
      console.error("Gagal mengambil data", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 🚀 HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 card-brutal bg-white">
        <div>
          <h2 className="text-3xl font-heading font-bold text-pop-dark tracking-tight uppercase">
            📦 Manajemen Stok
          </h2>
          <p className="font-medium text-gray-700 mt-1">
            Pantau sisa barang dan lacak siapa aja yang ngeluarin barang dari
            gudang.
          </p>
        </div>
        <Link
          to="/inventory/adjust"
          className="bg-green-400 border-[3px] border-pop-dark px-4 py-2 font-bold uppercase shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform whitespace-nowrap w-full md:w-auto text-center block"
        >
          ⇅ Update Stok (In/Out)
        </Link>
      </div>

      {/* 🗂️ TABS NAVIGATION BRUTALISM */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        <button
          className={`px-4 py-3 font-bold uppercase border-[3px] border-pop-dark shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform whitespace-nowrap ${
            activeTab === "stock"
              ? "bg-pop-yellow text-pop-dark"
              : "bg-white text-gray-600"
          }`}
          onClick={() => setActiveTab("stock")}
        >
          📦 Sisa Stok Saat Ini
        </button>
        <button
          className={`px-4 py-3 font-bold uppercase border-[3px] border-pop-dark shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform whitespace-nowrap ${
            activeTab === "history"
              ? "bg-pop-cyan text-pop-dark"
              : "bg-white text-gray-600"
          }`}
          onClick={() => setActiveTab("history")}
        >
          🕰️ Riwayat Mutasi Barang
        </button>
      </div>

      {/* 📊 TABEL KONTEN */}
      <div className="card-brutal bg-white p-0 overflow-hidden">
        <div className="overflow-x-auto p-4 md:p-6">
          {loading ? (
            <div className="p-10 text-center font-heading font-bold text-2xl uppercase">
              Memuat data...
            </div>
          ) : activeTab === "stock" ? (
            /* TAB 1: Tabel Stok Saat Ini */
            <table className="table-brutal">
              <thead>
                <tr>
                  <th>Cabang / Gudang</th>
                  <th>Nama Produk</th>
                  <th>SKU</th>
                  <th className="text-right">Kuantitas</th>
                </tr>
              </thead>
              <tbody>
                {inventories.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-6 text-center font-bold text-gray-500 italic"
                    >
                      Belum ada data stok.
                    </td>
                  </tr>
                ) : (
                  inventories.map((inv) => (
                    <tr
                      key={inv.ID}
                      className="hover:bg-pop-bg transition-colors"
                    >
                      <td className="font-bold">{inv.Branch?.Name || "-"}</td>
                      <td className="font-bold text-lg">
                        {inv.Product?.Name || "-"}
                      </td>
                      <td className="font-medium text-gray-600">
                        <span className="bg-pop-yellow border-[2px] border-pop-dark px-2 py-1 text-xs font-bold shadow-brutal-sm">
                          {inv.Product?.SKU || "-"}
                        </span>
                      </td>
                      <td
                        className={`text-right font-heading font-bold text-2xl ${inv.Quantity <= 5 ? "text-pop-red" : "text-green-600"}`}
                      >
                        {inv.Quantity}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            /* TAB 2: Tabel Riwayat Mutasi */
            <table className="table-brutal">
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th className="text-center">Tipe</th>
                  <th>Gudang</th>
                  <th>Produk</th>
                  <th className="text-right">Jumlah</th>
                  <th>Operator</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {movements.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-6 text-center font-bold text-gray-500 italic"
                    >
                      Belum ada riwayat mutasi.
                    </td>
                  </tr>
                ) : (
                  movements.map((mov) => (
                    <tr
                      key={mov.ID}
                      className="hover:bg-pop-bg transition-colors"
                    >
                      <td className="text-sm font-bold">
                        {new Date(mov.CreatedAt).toLocaleString("id-ID")}
                      </td>
                      <td className="text-center">
                        <span
                          className={`px-2 py-1 border-[2px] border-pop-dark text-xs font-bold shadow-brutal-sm ${
                            mov.MovementType === "IN"
                              ? "bg-pop-cyan text-pop-dark"
                              : "bg-pop-red text-white"
                          }`}
                        >
                          {mov.MovementType}
                        </span>
                      </td>
                      <td className="font-bold">{mov.Branch?.Name || "-"}</td>
                      <td className="font-bold">{mov.Product?.Name || "-"}</td>
                      <td className="text-right font-heading font-bold text-xl">
                        {mov.Quantity}
                      </td>
                      <td className="text-sm font-bold">
                        {mov.User?.Name || "Sistem"}
                      </td>
                      <td
                        className="text-sm max-w-xs truncate"
                        title={mov.Notes}
                      >
                        {mov.Notes || "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryList;
