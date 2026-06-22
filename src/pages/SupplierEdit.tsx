import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const SupplierEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    contact_person: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const fetchSupplier = async () => {
      try {
        const res = await axiosClient.get(`/api/v1/suppliers/${id}`);
        const supplier = res.data.data;

        setFormData({
          name: supplier.Name,
          contact_person: supplier.ContactPerson,
          email: supplier.Email,
          phone: supplier.Phone,
          address: supplier.Address,
        });
      } catch (err) {
        toast.error("Gagal memuat data supplier");
        navigate("/suppliers");
      } finally {
        setFetching(false);
      }
    };

    fetchSupplier();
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
      await axiosClient.put(`/api/v1/suppliers/${id}`, formData);
      toast.success("Data supplier berhasil di-update! 🛠️");
      navigate("/suppliers");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal mengupdate supplier");
    } finally {
      setLoading(false);
    }
  };

  if (fetching)
    return (
      <div className="p-10 text-center font-heading font-bold text-2xl uppercase">
        Memuat data supplier...
      </div>
    );

  return (
    <div className="card-brutal max-w-3xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          📝 Edit Supplier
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
            value={formData.name}
            required
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold text-lg"
          />
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Kontak Person (PIC)
          </label>
          <input
            type="text"
            name="contact_person"
            value={formData.contact_person}
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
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
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
            />
          </div>
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              No. Telepon
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
            />
          </div>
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

export default SupplierEdit;
