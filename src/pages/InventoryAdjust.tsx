import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const InventoryAdjust = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [branches, setBranches] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    product_id: "",
    branch_id: "",
    movement_type: "IN", // Default IN
    quantity: 1,
    notes: "",
  });

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [prodRes, branchRes] = await Promise.all([
          axiosClient.get("/api/v1/products"),
          axiosClient.get("/api/v1/branches"),
        ]);
        setProducts(prodRes.data.data || []);
        setBranches(branchRes.data.data || []);
      } catch (err) {
        toast.error("Gagal memuat opsi data");
        console.error("Gagal mengambil data dropdown", err);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "quantity" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosClient.post("/api/v1/inventory/adjust", formData);
      toast.success("Stok berhasil diperbarui! 📦");
      navigate("/inventory");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal mengupdate stok");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-brutal max-w-3xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          ⇅ Update Mutasi Stok
        </h2>
        <Link
          to="/inventory"
          className="text-pop-dark hover:underline font-bold text-sm uppercase"
        >
          Batal & Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Pilih Cabang / Gudang *
            </label>
            <select
              name="branch_id"
              required
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold cursor-pointer"
            >
              <option value="">-- Pilih Lokasi Gudang --</option>
              {branches.map((b) => (
                <option key={b.ID} value={b.ID}>
                  {b.Name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Pilih Produk *
            </label>
            <select
              name="product_id"
              required
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold cursor-pointer"
            >
              <option value="">-- Pilih Produk --</option>
              {products.map((p) => (
                <option key={p.ID} value={p.ID}>
                  {p.Name} ({p.SKU})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border-[3px] border-pop-dark bg-pop-bg">
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Tipe Mutasi *
            </label>
            <select
              name="movement_type"
              value={formData.movement_type}
              required
              onChange={handleChange}
              className={`w-full p-3 border-[3px] border-pop-dark outline-none font-bold cursor-pointer text-lg ${formData.movement_type === "IN" ? "bg-pop-cyan" : "bg-pop-red text-white"}`}
            >
              <option value="IN" className="bg-white text-pop-dark font-bold">
                IN (Barang Masuk / Nambah Stok)
              </option>
              <option value="OUT" className="bg-white text-pop-dark font-bold">
                OUT (Barang Keluar / Tarik Stok)
              </option>
            </select>
          </div>
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Kuantitas / Jumlah *
            </label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={formData.quantity}
              required
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-heading font-bold text-2xl text-center"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Catatan / Alasan
          </label>
          <textarea
            name="notes"
            rows={3}
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-medium"
            placeholder="Contoh: Stok masuk dari supplier A, atau Barang rusak ditarik dari gudang..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-400 btn-brutal text-xl uppercase tracking-widest mt-8"
        >
          {loading ? "Memproses Mutasi..." : "Simpan Perubahan Stok"}
        </button>
      </form>
    </div>
  );
};

export default InventoryAdjust;
