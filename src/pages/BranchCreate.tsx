import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const BranchCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosClient.post("/api/v1/branches", formData);
      toast.success("Cabang baru sukses diekspansi! 🚀");
      navigate("/branches");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal menambahkan cabang");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-brutal max-w-3xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          🏢 Tambah Cabang Baru
        </h2>
        <Link
          to="/branches"
          className="text-pop-dark hover:underline font-bold text-sm uppercase"
        >
          Batal & Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Nama Cabang / Toko / Gudang *
          </label>
          <input
            type="text"
            name="name"
            required
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold text-lg"
            placeholder="Contoh: Gudang Pusat Jakarta"
            autoFocus
          />
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            No. Telepon Cabang
          </label>
          <input
            type="text"
            name="phone"
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
            placeholder="Contoh: 021-xxxxxx"
          />
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Alamat Lengkap
          </label>
          <textarea
            name="address"
            rows={3}
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-medium"
            placeholder="Masukkan alamat lengkap operasional cabang..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pop-cyan btn-brutal text-xl uppercase tracking-widest mt-8"
        >
          {loading ? "Membangun Cabang..." : "Simpan Cabang"}
        </button>
      </form>
    </div>
  );
};

export default BranchCreate;
