import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

interface Product {
  ID: string;
  SKU: string;
  Name: string;
  CostPrice: number;
  SellingPrice: number;
  ImageURL: string;
  Category: {
    Name: string;
  };
}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await axiosClient.get("/api/v1/products");
      setProducts(res.data.data || []);
    } catch (err) {
      toast.error("Gagal mengambil data produk");
      console.error("Gagal mengambil data produk", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        "Yakin ingin meledakkan produk ini? 💥 Data akan hilang permanen!",
      )
    )
      return;

    try {
      await axiosClient.delete(`/api/v1/products/${id}`);
      toast.success("Produk berhasil dihapus!");
      fetchProducts();
    } catch (err) {
      toast.error("Gagal menghapus produk. Akses ditolak.");
    }
  };

  return (
    <div className="space-y-6">
      {/* 🚀 HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 card-brutal bg-white">
        <div>
          <h2 className="text-3xl font-heading font-bold text-pop-dark tracking-tight uppercase">
            🛒 Manajemen Produk
          </h2>
          <p className="font-medium text-gray-700 mt-1">
            Daftar semua barang dagangan yang ada di sistem lo.
          </p>
        </div>
        <Link
          to="/products/create"
          className="bg-pop-cyan btn-brutal whitespace-nowrap w-full md:w-auto text-center block"
        >
          + Tambah Produk Baru
        </Link>
      </div>

      {/* 📊 TABEL PRODUK */}
      <div className="card-brutal bg-white p-0 overflow-hidden">
        <div className="overflow-x-auto p-4 md:p-6">
          <table className="table-brutal">
            <thead>
              <tr>
                <th className="text-center w-20">Gambar</th>
                <th>SKU</th>
                <th>Nama Produk</th>
                <th>Kategori</th>
                <th>Harga Modal</th>
                <th>Harga Jual</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center font-bold">
                    Memuat data produk...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-6 text-center font-bold text-gray-500 italic"
                  >
                    Belum ada produk yang ditambahkan.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.ID} className="hover:bg-pop-bg transition-colors">
                    <td className="p-3 text-center">
                      {p.ImageURL ? (
                        <img
                          src={p.ImageURL}
                          alt={p.Name}
                          className="w-14 h-14 object-cover border-[3px] border-pop-dark shadow-brutal-sm mx-auto"
                        />
                      ) : (
                        <div className="w-14 h-14 bg-gray-200 border-[3px] border-pop-dark flex items-center justify-center text-[10px] font-bold mx-auto shadow-brutal-sm">
                          NO IMG
                        </div>
                      )}
                    </td>
                    <td className="p-3 text-sm font-bold">{p.SKU}</td>
                    <td className="p-3 font-bold text-lg text-pop-dark">
                      {p.Name}
                    </td>
                    <td className="p-3">
                      <span className="bg-pop-yellow border-[2px] border-pop-dark px-2 py-1 text-xs font-bold shadow-brutal-sm">
                        {p.Category?.Name || "N/A"}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-gray-600">
                      Rp {p.CostPrice.toLocaleString("id-ID")}
                    </td>
                    <td className="p-3 font-heading font-bold text-lg text-green-600">
                      Rp {p.SellingPrice.toLocaleString("id-ID")}
                    </td>
                    <td className="p-3 text-center space-x-2">
                      <Link
                        to={`/products/edit/${p.ID}`}
                        className="inline-block bg-pop-yellow border-[2px] border-pop-dark px-3 py-1 font-bold text-sm shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(p.ID)}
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

export default ProductList;
