import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

interface Branch {
  ID: string;
  Name: string;
  Phone: string;
  Address: string;
}

const BranchList = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBranches = async () => {
    try {
      const res = await axiosClient.get("/api/v1/branches");
      setBranches(res.data.data || []);
    } catch (err) {
      toast.error("Gagal mengambil data cabang");
      console.error("Gagal mengambil data cabang", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        "Yakin ingin menghancurkan cabang ini? 💥 Peringatan: Semua data stok di cabang ini bisa terdampak!",
      )
    )
      return;

    try {
      await axiosClient.delete(`/api/v1/branches/${id}`);
      toast.success("Cabang berhasil diratakan dengan tanah!");
      fetchBranches();
    } catch (err) {
      toast.error(
        "Gagal menghapus cabang. Pastikan lo punya akses ADMIN/OWNER.",
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* 🚀 HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 card-brutal bg-white">
        <div>
          <h2 className="text-3xl font-heading font-bold text-pop-dark tracking-tight uppercase">
            🏢 Manajemen Cabang
          </h2>
          <p className="font-medium text-gray-700 mt-1">
            Pantau dan kelola seluruh lokasi toko atau gudang lo di sini.
          </p>
        </div>
        <Link
          to="/branches/create"
          className="bg-pop-cyan btn-brutal whitespace-nowrap w-full md:w-auto text-center block"
        >
          + Tambah Cabang
        </Link>
      </div>

      {/* 📊 TABEL CABANG */}
      <div className="card-brutal bg-white p-0 overflow-hidden">
        <div className="overflow-x-auto p-4 md:p-6">
          <table className="table-brutal">
            <thead>
              <tr>
                <th>Nama Cabang / Gudang</th>
                <th>No. Telepon</th>
                <th>Alamat Lengkap</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-6 text-center font-bold">
                    Memuat data cabang...
                  </td>
                </tr>
              ) : branches.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="p-6 text-center font-bold text-gray-500 italic"
                  >
                    Belum ada cabang yang terdaftar. Buka cabang baru dong!
                  </td>
                </tr>
              ) : (
                branches.map((b) => (
                  <tr key={b.ID} className="hover:bg-pop-bg transition-colors">
                    <td className="p-3 font-bold text-lg text-pop-dark">
                      {b.Name}
                    </td>
                    <td className="p-3 font-medium">
                      {b.Phone ? (
                        <span className="bg-pop-yellow border-[2px] border-pop-dark px-2 py-1 text-xs font-bold shadow-brutal-sm">
                          {b.Phone}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td
                      className="p-3 text-sm font-medium max-w-xs truncate"
                      title={b.Address}
                    >
                      {b.Address || "-"}
                    </td>
                    <td className="p-3 text-center space-x-2 whitespace-nowrap">
                      <Link
                        to={`/branches/edit/${b.ID}`}
                        className="inline-block bg-pop-yellow border-[2px] border-pop-dark px-3 py-1 font-bold text-sm shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(b.ID)}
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

export default BranchList;
