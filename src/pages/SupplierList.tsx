import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

interface Supplier {
  ID: string;
  Name: string;
  ContactPerson: string;
  Email: string;
  Phone: string;
  Address: string;
}

const SupplierList = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSuppliers = async () => {
    try {
      const res = await axiosClient.get("/api/v1/suppliers");
      setSuppliers(res.data.data || []);
    } catch (err) {
      toast.error("Gagal mengambil data supplier");
      console.error("Gagal mengambil data supplier", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        "Yakin ingin memutuskan kontrak dengan supplier ini? 💥 Data akan dihapus!",
      )
    )
      return;

    try {
      await axiosClient.delete(`/api/v1/suppliers/${id}`);
      toast.success("Supplier berhasil dihapus dari sistem!");
      fetchSuppliers();
    } catch (err) {
      toast.error("Gagal menghapus supplier. Akses khusus ADMIN/OWNER.");
    }
  };

  return (
    <div className="space-y-6">
      {/* 🚀 HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 card-brutal bg-white">
        <div>
          <h2 className="text-3xl font-heading font-bold text-pop-dark tracking-tight uppercase">
            🚚 Manajemen Supplier
          </h2>
          <p className="font-medium text-gray-700 mt-1">
            Daftar para pemasok barang andalan gudang lo.
          </p>
        </div>
        <Link
          to="/suppliers/create"
          className="bg-pop-cyan btn-brutal whitespace-nowrap w-full md:w-auto text-center block"
        >
          + Tambah Supplier
        </Link>
      </div>

      {/* 📊 TABEL SUPPLIER */}
      <div className="card-brutal bg-white p-0 overflow-hidden">
        <div className="overflow-x-auto p-4 md:p-6">
          <table className="table-brutal">
            <thead>
              <tr>
                <th>Nama Perusahaan</th>
                <th>Kontak Person (PIC)</th>
                <th>Email & Telepon</th>
                <th>Alamat Lengkap</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-6 text-center font-bold">
                    Memuat data supplier...
                  </td>
                </tr>
              ) : suppliers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-6 text-center font-bold text-gray-500 italic"
                  >
                    Belum ada supplier yang terdaftar.
                  </td>
                </tr>
              ) : (
                suppliers.map((s) => (
                  <tr key={s.ID} className="hover:bg-pop-bg transition-colors">
                    <td className="p-3 font-bold text-lg text-pop-dark">
                      {s.Name}
                    </td>
                    <td className="p-3 font-medium">
                      <span className="bg-pop-yellow border-[2px] border-pop-dark px-2 py-1 text-xs font-bold shadow-brutal-sm inline-block">
                        {s.ContactPerson || "Tidak Ada PIC"}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-sm">{s.Email || "-"}</div>
                      <div className="text-xs font-bold text-gray-500 mt-1">
                        {s.Phone || "-"}
                      </div>
                    </td>
                    <td
                      className="p-3 text-sm font-medium max-w-xs truncate"
                      title={s.Address}
                    >
                      {s.Address || "-"}
                    </td>
                    <td className="p-3 text-center space-x-2 whitespace-nowrap">
                      <Link
                        to={`/suppliers/edit/${s.ID}`}
                        className="inline-block bg-pop-yellow border-[2px] border-pop-dark px-3 py-1 font-bold text-sm shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(s.ID)}
                        className="inline-block bg-pop-red text-white border-[2px] border-pop-dark px-3 py-1 font-bold text-sm shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SupplierList;
