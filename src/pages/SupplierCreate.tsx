import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const SupplierCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact_person: "",
    email: "",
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
      await axiosClient.post("/api/v1/suppliers", formData);
      toast.success("Supplier baru berhasil mendarat! 🚀");
      navigate("/suppliers");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal menambahkan supplier");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-brutal max-w-3xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          🤝 Tambah Supplier
        </h2>
        <Link
          to="/suppliers"
          className="text-pop-dark hover:underline font-bold text-sm uppercase"
        >
          Batal & Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Nama Perusahaan / Supplier *
          </label>
          <input
            type="text"
            name="name"
            required
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold text-lg"
            placeholder="Contoh: PT. Sumber Makmur"
            autoFocus
          />
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Kontak Person (PIC)
          </label>
          <input
            type="text"
            name="contact_person"
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
            placeholder="Contoh: Pak Budi"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Email
            </label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
              placeholder="budi@sumbermakmur.com"
            />
          </div>
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              No. Telepon
            </label>
            <input
              type="text"
              name="phone"
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
              placeholder="08123456789"
            />
          </div>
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
            placeholder="Masukkan alamat lengkap gudang atau kantor supplier..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pop-cyan btn-brutal text-xl uppercase tracking-widest mt-8"
        >
          {loading ? "Menyimpan Data..." : "Simpan Supplier"}
        </button>
      </form>
    </div>
  );
};

export default SupplierCreate;
