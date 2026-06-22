import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const POCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // State untuk dropdown
  const [branches, setBranches] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  // State untuk data utama PO
  const [formData, setFormData] = useState({
    branch_id: "",
    supplier_id: "",
    notes: "",
  });

  // State array untuk daftar barang yang dibeli (minimal 1 baris kosong)
  const [items, setItems] = useState([
    { product_id: "", quantity: 1, unit_price: 0 },
  ]);

  useEffect(() => {
    // Ambil data buat dropdown saat halaman dimuat
    const fetchOptions = async () => {
      try {
        const [bRes, sRes, pRes] = await Promise.all([
          axiosClient.get("/api/v1/branches"),
          axiosClient.get("/api/v1/suppliers"),
          axiosClient.get("/api/v1/products"),
        ]);
        setBranches(bRes.data.data || []);
        setSuppliers(sRes.data.data || []);
        setProducts(pRes.data.data || []);
      } catch (err) {
        console.error("Gagal mengambil data dropdown", err);
      }
    };
    fetchOptions();
  }, []);

  const handleMainChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleItemChange = (
    index: number,
    field: string,
    value: string | number,
  ) => {
    const newItems = [...items];
    (newItems[index] as any)[field] =
      field === "product_id" ? value : Number(value);

    // Auto-fill harga beli kalau user milih produk
    if (field === "product_id") {
      const selectedProduct = products.find((p) => p.ID === value);
      if (selectedProduct) {
        newItems[index].unit_price = selectedProduct.CostPrice;
      }
    }

    setItems(newItems);
  };

  const addItemRow = () => {
    setItems([...items, { product_id: "", quantity: 1, unit_price: 0 }]);
  };

  const removeItemRow = (index: number) => {
    if (items.length > 1) {
      const newItems = items.filter((_, i) => i !== index);
      setItems(newItems);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        items: items,
      };

      await axiosClient.post("/api/v1/po", payload);
      alert("Purchase Order berhasil dibuat! Status saat ini: PENDING.");
      navigate("/po");
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal membuat Purchase Order");
    } finally {
      setLoading(false);
    }
  };

  // Hitung total harga secara realtime buat ditampilin di UI
  const calculateTotal = () => {
    return items.reduce(
      (total, item) => total + item.quantity * item.unit_price,
      0,
    );
  };

  return (
    <div className="card-brutal max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          📝 Buat Purchase Order
        </h2>
        <Link to="/po" className="text-pop-dark hover:underline font-bold">
          Batal & Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Cabang & Supplier */}
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="font-bold mb-2 uppercase text-sm">
              Cabang / Gudang Tujuan *
            </label>
            <select
              name="branch_id"
              required
              onChange={handleMainChange}
              className="p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-medium cursor-pointer"
            >
              <option value="">-- Pilih Cabang --</option>
              {branches.map((b) => (
                <option key={b.ID} value={b.ID}>
                  {b.Name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="font-bold mb-2 uppercase text-sm">
              Pilih Supplier *
            </label>
            <select
              name="supplier_id"
              required
              onChange={handleMainChange}
              className="p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-medium cursor-pointer"
            >
              <option value="">-- Pilih Supplier --</option>
              {suppliers.map((s) => (
                <option key={s.ID} value={s.ID}>
                  {s.Name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Dynamic Items */}
        <div className="border-[3px] border-pop-dark p-4 bg-pop-bg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-heading font-bold text-xl uppercase">
              Daftar Barang
            </h3>
            <button
              type="button"
              onClick={addItemRow}
              className="bg-pop-cyan border-[2px] border-pop-dark px-3 py-1 font-bold text-sm shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
            >
              + Tambah Baris
            </button>
          </div>

          {items.map((item, index) => (
            <div
              key={index}
              className="flex gap-4 items-end mb-4 pb-4 border-b-2 border-dashed border-gray-300"
            >
              <div className="flex-1">
                <label className="block text-xs font-bold mb-1 uppercase">
                  Produk
                </label>
                <select
                  required
                  value={item.product_id}
                  onChange={(e) =>
                    handleItemChange(index, "product_id", e.target.value)
                  }
                  className="w-full p-2 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow"
                >
                  <option value="">-- Pilih --</option>
                  {products.map((p) => (
                    <option key={p.ID} value={p.ID}>
                      {p.Name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-24">
                <label className="block text-xs font-bold mb-1 uppercase">
                  Qty
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(index, "quantity", e.target.value)
                  }
                  className="w-full p-2 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow text-center font-bold"
                />
              </div>
              <div className="w-40">
                <label className="block text-xs font-bold mb-1 uppercase">
                  Harga Beli (Rp)
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={item.unit_price}
                  onChange={(e) =>
                    handleItemChange(index, "unit_price", e.target.value)
                  }
                  className="w-full p-2 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow font-bold"
                />
              </div>
              <div className="w-40">
                <label className="block text-xs font-bold mb-1 uppercase">
                  Subtotal
                </label>
                <div className="p-2 bg-gray-200 border-[3px] border-pop-dark font-bold text-right">
                  {(item.quantity * item.unit_price).toLocaleString("id-ID")}
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeItemRow(index)}
                className="bg-pop-red text-white p-2 border-[3px] border-pop-dark font-bold hover:bg-red-600 transition-colors h-[46px]"
                title="Hapus Baris"
              >
                X
              </button>
            </div>
          ))}

          <div className="flex justify-end mt-4">
            <div className="bg-pop-yellow border-[3px] border-pop-dark p-3 text-right shadow-brutal-sm">
              <span className="font-bold uppercase mr-4">
                Total Estimasi PO:
              </span>
              <span className="text-2xl font-heading font-bold tracking-tighter">
                Rp {calculateTotal().toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </div>

        {/* Row 3: Notes */}
        <div className="flex flex-col">
          <label className="font-bold mb-2 uppercase text-sm">
            Catatan Tambahan
          </label>
          <textarea
            name="notes"
            rows={2}
            onChange={handleMainChange}
            className="p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors"
            placeholder="Misal: Tolong dikirim dengan asuransi kayu..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pop-cyan btn-brutal text-xl uppercase tracking-widest mt-4"
        >
          {loading ? "Memproses..." : "Kirim Pesanan (PO)"}
        </button>
      </form>
    </div>
  );
};

export default POCreate;
