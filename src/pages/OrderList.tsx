import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const POList = () => {
  const [pos, setPOs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPOs = async () => {
    try {
      const res = await axiosClient.get("/api/v1/po");
      setPOs(res.data.data || []);
    } catch (err) {
      console.error("Gagal mengambil data PO", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPOs();
  }, []);

  const handleAction = async (
    id: string,
    action: "approve" | "reject" | "receive",
  ) => {
    const confirmMsg =
      action === "receive"
        ? "Terima barang dan masukkan ke stok gudang?"
        : `Yakin ingin ${action} dokumen PO ini?`;

    if (!window.confirm(confirmMsg)) return;

    try {
      await axiosClient.put(`/api/v1/po/${id}/${action}`);
      fetchPOs(); // Refresh tabel setelah aksi berhasil
    } catch (err: any) {
      alert(err.response?.data?.message || `Gagal memproses ${action}`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <span className="bg-pop-yellow border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            PENDING
          </span>
        );
      case "APPROVED":
        return (
          <span className="bg-pop-cyan border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            APPROVED
          </span>
        );
      case "REJECTED":
        return (
          <span className="bg-pop-red text-white border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            REJECTED
          </span>
        );
      case "RECEIVED":
        return (
          <span className="bg-green-400 border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            RECEIVED
          </span>
        );
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <div className="card-brutal bg-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-heading font-bold text-pop-dark tracking-tight uppercase">
          🛒 Purchase Orders
        </h2>
        <Link to="/po/create" className="bg-pop-cyan btn-brutal inline-block">
          + Buat PO Baru
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="table-brutal">
          <thead>
            <tr>
              <th>Nomor PO</th>
              <th>Tanggal</th>
              <th>Supplier</th>
              <th>Cabang/Gudang</th>
              <th>Total</th>
              <th className="text-center">Status</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-6 text-center font-bold">
                  Memuat data...
                </td>
              </tr>
            ) : pos.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center font-bold">
                  Belum ada dokumen Purchase Order.
                </td>
              </tr>
            ) : (
              pos.map((po) => (
                <tr key={po.ID} className="hover:bg-gray-50 transition-colors">
                  <td className="font-bold">{po.PONumber}</td>
                  <td className="text-sm">
                    {new Date(po.CreatedAt).toLocaleDateString("id-ID")}
                  </td>
                  <td>{po.Supplier?.Name || "-"}</td>
                  <td>{po.Branch?.Name || "-"}</td>
                  <td className="font-bold">
                    Rp {po.TotalAmount.toLocaleString("id-ID")}
                  </td>
                  <td className="text-center">{getStatusBadge(po.Status)}</td>
                  <td className="text-center space-x-2">
                    {po.Status === "PENDING" && (
                      <>
                        <button
                          onClick={() => handleAction(po.ID, "approve")}
                          className="bg-pop-cyan border-2 border-pop-dark px-2 py-1 text-xs font-bold hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform shadow-brutal-sm"
                        >
                          Setujui
                        </button>
                        <button
                          onClick={() => handleAction(po.ID, "reject")}
                          className="bg-pop-red text-white border-2 border-pop-dark px-2 py-1 text-xs font-bold hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform shadow-brutal-sm"
                        >
                          Tolak
                        </button>
                      </>
                    )}
                    {po.Status === "APPROVED" && (
                      <button
                        onClick={() => handleAction(po.ID, "receive")}
                        className="bg-green-400 border-2 border-pop-dark px-2 py-1 text-xs font-bold hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform shadow-brutal-sm"
                      >
                        Terima Barang
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default POList;
