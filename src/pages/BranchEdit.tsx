import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const BranchEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const fetchBranch = async () => {
      try {
        const res = await axiosClient.get(`/api/v1/branches/${id}`);
        const branch = res.data.data;

        setFormData({
          name: branch.Name,
          phone: branch.Phone,
          address: branch.Address,
        });
      } catch (err) {
        toast.error("Gagal memuat data cabang");
        navigate("/branches");
      } finally {
        setFetching(false);
      }
    };

    fetchBranch();
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosClient.put(`/api/v1/branches/${id}`, formData);
      toast.success("Data cabang berhasil di-update! 🛠️");
      navigate("/branches");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal mengupdate cabang");
    } finally {
      setLoading(false);
    }
  };

  if (fetching)
    return (
      <div className="p-10 text-center font-heading font-bold text-2xl uppercase">
        Memuat data cabang...
      </div>
    );

  return (
    <div className="card-brutal max-w-3xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          📝 Edit Cabang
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
            value={formData.name}
            required
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold text-lg"
          />
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            No. Telepon Cabang
          </label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
          />
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Alamat Lengkap
          </label>
          <textarea
            name="address"
            value={formData.address}
            rows={3}
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-medium"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pop-yellow btn-brutal text-xl uppercase tracking-widest mt-8"
        >
          {loading ? "Mengupdate Data..." : "Simpan Perubahan"}
        </button>
      </form>
    </div>
  );
};

export default BranchEdit;
