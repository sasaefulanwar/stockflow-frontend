import { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [summary, setSummary] = useState({
    total_products: 0,
    total_branches: 0,
    total_suppliers: 0,
    low_stock_alerts: 0
  });
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [movements, setMovements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axiosClient.get('/api/v1/dashboard');
        if (res.data.success) {
          setSummary(res.data.data.summary);
          setTopProducts(res.data.data.top_products || []);
          setMovements(res.data.data.monthly_movements || []);
        }
      } catch (err) {
        console.error('Gagal mengambil data dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="p-10 text-2xl font-bold font-heading uppercase">Memuat Markas Komando...</div>;

  return (
    <div className="space-y-8">
      {/* 🚀 HERO SECTION BRUTALISM */}
      <div className={`p-8 border-[3px] border-pop-dark shadow-brutal ${summary.low_stock_alerts > 0 ? 'bg-pop-red text-white' : 'bg-pop-yellow text-pop-dark'}`}>
        <h1 className="text-4xl font-heading font-bold uppercase tracking-tight mb-2">
          {summary.low_stock_alerts > 0
            ? `⚠ GAWAT CUY! ${summary.low_stock_alerts} Produk Stoknya Menipis!`
            : '🔥 Inventory Looking Good! Aman Terkendali!'}
        </h1>
        <p className="text-lg font-medium border-t-2 border-current pt-2 mt-2 inline-block">
          Pantau terus pergerakan barang lo di mari biar gak kecolongan.
        </p>
      </div>

      {/* 📊 KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-pop-yellow border-[3px] border-pop-dark p-6 shadow-brutal hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform">
          <h3 className="font-bold text-xl uppercase mb-4 border-b-2 border-pop-dark pb-2">📦 Products</h3>
          <p className="text-6xl font-heading font-bold">{summary.total_products}</p>
        </div>
        
        <div className="bg-pop-cyan border-[3px] border-pop-dark p-6 shadow-brutal hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform">
          <h3 className="font-bold text-xl uppercase mb-4 border-b-2 border-pop-dark pb-2">🏢 Branches</h3>
          <p className="text-6xl font-heading font-bold">{summary.total_branches}</p>
        </div>

        <div className="bg-pink-400 border-[3px] border-pop-dark p-6 shadow-brutal hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform">
          <h3 className="font-bold text-xl uppercase mb-4 border-b-2 border-pop-dark pb-2">🚚 Suppliers</h3>
          <p className="text-6xl font-heading font-bold">{summary.total_suppliers}</p>
        </div>

        <div className="bg-orange-400 border-[3px] border-pop-dark p-6 shadow-brutal hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform">
          <h3 className="font-bold text-xl uppercase mb-4 border-b-2 border-pop-dark pb-2">⚠ Low Stock</h3>
          <p className="text-6xl font-heading font-bold">{summary.low_stock_alerts}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 📈 MONTHLY MOVEMENT CHART */}
        <div className="card-brutal bg-white">
          <h2 className="text-2xl font-heading font-bold uppercase mb-6 bg-pop-dark text-white inline-block px-4 py-2">
            📊 Pergerakan Stok (6 Bulan)
          </h2>
          <div className="h-80 w-full">
            {movements.length === 0 ? (
              <div className="flex h-full items-center justify-center font-bold">Belum ada data pergerakan stok.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={movements} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#111111" />
                  <XAxis dataKey="month" stroke="#111111" tick={{ fontWeight: 'bold', fontSize: 12 }} />
                  <YAxis stroke="#111111" tick={{ fontWeight: 'bold' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFDE59', 
                      border: '3px solid #111111', 
                      borderRadius: '0', 
                      boxShadow: '3px 3px 0px #111111', 
                      fontWeight: 'bold',
                      color: '#111111'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontWeight: 'bold', paddingTop: '10px' }} />
                  <Bar dataKey="total_in" name="Barang Masuk (IN)" fill="#5CE1E6" stroke="#111111" strokeWidth={3} />
                  <Bar dataKey="total_out" name="Barang Keluar (OUT)" fill="#FF5757" stroke="#111111" strokeWidth={3} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* 🔥 TOP PRODUCTS TABLE */}
        <div className="card-brutal bg-white">
          <h2 className="text-2xl font-heading font-bold uppercase mb-6 bg-pop-dark text-white inline-block px-4 py-2">
            🔥 Top 5 Paling Laku
          </h2>
          <div className="overflow-x-auto">
            <table className="table-brutal">
              <thead>
                <tr>
                  <th className="w-16 text-center">Rank</th>
                  <th>Nama Produk</th>
                  <th className="text-right">Total OUT</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.length === 0 ? (
                  <tr><td colSpan={3} className="p-4 text-center font-bold">Belum ada pergerakan barang.</td></tr>
                ) : (
                  topProducts.map((p, index) => (
                    <tr key={index} className="hover:bg-pop-yellow transition-colors">
                      <td className="font-bold text-center text-xl">#{index + 1}</td>
                      <td className="font-bold text-lg">{p.product_name}</td>
                      <td className="text-right font-heading font-bold text-2xl text-pop-red">{p.total_out}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;