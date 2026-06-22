import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

interface Category {
  ID: string;
  Name: string;
}

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [currentImage, setCurrentImage] = useState("");

  const [formData, setFormData] = useState({
    category_id: "",
    sku: "",
    name: "",
    description: "",
    cost_price: 0,
    selling_price: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await axiosClient.get("/api/v1/categories");
        setCategories(catRes.data.data || []);

        const prodRes = await axiosClient.get(`/api/v1/products/${id}`);
        const product = prodRes.data.data;

        setFormData({
          category_id: product.Category.ID || product.CategoryID,
          sku: product.SKU,
          name: product.Name,
          description: product.Description,
          cost_price: product.CostPrice,
          selling_price: product.SellingPrice,
        });
        setCurrentImage(product.ImageURL);
      } catch (err) {
        toast.error("Gagal memuat data produk");
        navigate("/products");
      } finally {
        setFetching(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === "cost_price" || name === "selling_price"
          ? Number(value)
          : value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosClient.put(`/api/v1/products/${id}`, formData);

      if (imageFile) {
        const imageFormData = new FormData();
        imageFormData.append("image", imageFile);

        await axiosClient.post(`/api/v1/products/${id}/image`, imageFormData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      toast.success("Produk berhasil diupdate! 🛠️");
      navigate("/products");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal mengupdate produk");
    } finally {
      setLoading(false);
    }
  };

  if (fetching)
    return (
      <div className="p-10 text-center font-heading font-bold text-2xl uppercase">
        Memuat data produk...
      </div>
    );

  return (
    <div className="card-brutal max-w-3xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6 border-b-[3px] border-pop-dark pb-4">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-tight">
          📝 Edit Produk
        </h2>
        <Link
          to="/products"
          className="text-pop-dark hover:underline font-bold text-sm uppercase"
        >
          Batal & Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Kategori *
          </label>
          <select
            name="category_id"
            value={formData.category_id}
            required
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold cursor-pointer"
          >
            <option value="">-- Pilih Kategori --</option>
            {categories.map((cat) => (
              <option key={cat.ID} value={cat.ID}>
                {cat.Name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              SKU *
            </label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              required
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
            />
          </div>
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Nama Produk *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              required
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold mb-2 uppercase text-sm">
            Deskripsi
          </label>
          <textarea
            name="description"
            value={formData.description}
            rows={3}
            onChange={handleChange}
            className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-medium"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Harga Beli / Modal (Rp) *
            </label>
            <input
              type="number"
              name="cost_price"
              value={formData.cost_price}
              required
              min="0"
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold text-lg"
            />
          </div>
          <div>
            <label className="block font-bold mb-2 uppercase text-sm">
              Harga Jual (Rp) *
            </label>
            <input
              type="number"
              name="selling_price"
              value={formData.selling_price}
              required
              min="0"
              onChange={handleChange}
              className="w-full p-3 border-[3px] border-pop-dark outline-none focus:bg-pop-yellow transition-colors font-bold text-lg text-green-700"
            />
          </div>
        </div>

        <div className="border-t-[3px] border-pop-dark pt-6 mt-6">
          <label className="block font-bold mb-4 uppercase text-sm">
            Gambar Produk
          </label>

          {currentImage && !imageFile && (
            <div className="mb-4 inline-block">
              <img
                src={currentImage}
                alt="Current Product"
                className="h-32 w-32 object-cover border-[3px] border-pop-dark shadow-brutal-sm"
              />
              <p className="text-xs font-bold text-gray-500 mt-2 uppercase">
                Gambar Saat Ini
              </p>
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full p-2 border-[3px] border-pop-dark border-dashed bg-pop-bg font-bold cursor-pointer file:mr-4 file:py-2 file:px-4 file:border-[3px] file:border-pop-dark file:text-sm file:font-bold file:bg-pop-yellow file:text-pop-dark hover:file:translate-x-[-2px] hover:file:translate-y-[-2px] file:transition-transform file:shadow-brutal-sm"
          />
          <p className="text-xs font-bold text-gray-500 mt-2 uppercase">
            Upload baru untuk menimpa gambar lama.
          </p>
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

export default ProductEdit;
