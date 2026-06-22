import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

interface Category {
  ID: string;
  Name: string;
}

const CategoryPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // State buat nampilin popup form

  const fetchCategories = async () => {
    try {
      const res = await axiosClient.get("/api/v1/categories");
      setCategories(res.data.data || []);
    } catch (err) {
      toast.error("Gagal mengambil data kategori");
      console.error("Gagal mengambil kategori", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);

    try {
      await axiosClient.post("/api/v1/categories", { name });
      setName("");
      setIsModalOpen(false); // Tutup modal setelah sukses
      toast.success("Kategori berhasil ditambahkan! 🚀");
      fetchCategories();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Gagal membuat kategori. Khusus ADMIN/OWNER.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Yakin ingin meledakkan kategori ini? 💥")) return;

    try {
      await axiosClient.delete(`/api/v1/categories/${id}`);
      toast.success("Kategori berhasil dihapus!");
      fetchCategories();
    } catch (err) {
      toast.error("Gagal menghapus kategori.");
    }
  };

  return (
    <div className="space-y-6">
      {/* 🚀 HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 card-brutal bg-white">
        <div>
          <h2 className="text-3xl font-heading font-bold uppercase tracking-tight text-pop-dark">
            🏷️ Manajemen Kategori
          </h2>
          <p className="font-medium text-gray-700 mt-1">
            Atur jenis barang biar isi gudang lo gampang dicari.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-pop-cyan btn-brutal whitespace-nowrap w-full md:w-auto"
        >
          + Tambah Kategori
        </button>
      </div>

      {/* 📊 TABEL BRUTALISM */}
      <div className="card-brutal bg-white p-0 overflow-hidden">
        <div className="overflow-x-auto p-4 md:p-6">
          <table className="table-brutal">
            <thead>
              <tr>
                <th>Nama Kategori</th>
                <th className="w-32 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr
                  key={cat.ID}
                  className="hover:bg-pop-yellow transition-colors"
                >
                  <td className="font-bold text-lg">{cat.Name}</td>
                  <td className="text-center">
                    <button
                      onClick={() => handleDelete(cat.ID)}
                      className="bg-pop-red text-white border-[2px] border-pop-dark px-3 py-1 font-bold text-sm shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td
                    colSpan={2}
                    className="p-6 text-center font-bold text-gray-500 italic"
                  >
                    Belum ada kategori. Bikin dulu gih!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🛑 MODAL / POPUP FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pop-dark/70 backdrop-blur-sm">
          <div className="bg-pop-yellow card-brutal w-full max-w-md transform transition-all duration-300 scale-100">
            <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
              <h3 className="text-2xl font-heading font-bold uppercase">
                Tambah Kategori
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-pop-red text-white border-[2px] border-pop-dark px-3 py-1 font-bold hover:translate-x-[-2px] hover:translate-y-[-2px] shadow-brutal-sm transition-transform"
              >
                X
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-6">
              <div className="flex flex-col">
                <label className="font-bold mb-2 uppercase text-sm">
                  Nama Kategori *
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Elektronik..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="p-3 border-[3px] border-pop-dark outline-none focus:bg-white transition-colors font-bold text-lg"
                  autoFocus
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-pop-cyan btn-brutal text-lg uppercase tracking-wider"
              >
                {loading ? "Menyimpan..." : "Simpan Data"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
