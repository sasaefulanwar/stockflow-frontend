import { useState, useEffect } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await axiosClient.get("/api/v1/notifications");
      if (res.data.success) {
        setNotifications(res.data.data || []);
      }
    } catch (err) {
      console.error("Gagal mengambil notifikasi", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const markAsRead = async (id: string) => {
    try {
      await axiosClient.put(`/api/v1/notifications/${id}/read`);
      setNotifications(notifications.filter((n) => n.ID !== id));
    } catch (err) {
      console.error("Gagal tandai dibaca", err);
    }
  };

  // Fungsi sakti buat nentuin styling menu berdasarkan halaman aktif
  const getMenuClass = (path: string) => {
    const isActive =
      location.pathname === path ||
      (path !== "/" && location.pathname.startsWith(path));
    const baseStyle =
      "block font-bold uppercase border-[3px] p-2 transition-all duration-200";

    if (isActive) {
      // Styling kalau menu SEDANG AKTIF
      return `${baseStyle} bg-pop-cyan text-pop-dark border-pop-dark shadow-brutal-sm translate-x-[-4px] translate-y-[-4px]`;
    }
    // Styling kalau menu TIDAK AKTIF (default)
    return `${baseStyle} bg-transparent text-pop-dark border-transparent hover:bg-white hover:border-pop-dark hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-sm`;
  };

  return (
    <div className="flex h-screen bg-pop-bg font-body text-pop-dark overflow-hidden relative">
      {/* 🌑 OVERLAY MOBILE BIAR MAKIN ESTETIK */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-pop-dark/60 z-30 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* 🚀 SIDEBAR BRUTALISM */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-pop-yellow border-r-[3px] border-pop-dark flex flex-col shadow-brutal z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b-[3px] border-pop-dark bg-white flex justify-between items-center">
          <h1 className="text-3xl font-heading font-bold uppercase tracking-tighter">
            📦 StockFlow
          </h1>
          <button
            className="md:hidden font-bold text-xl border-[2px] border-pop-dark px-2 bg-pop-red text-white hover:bg-red-600 transition-colors"
            onClick={() => setIsSidebarOpen(false)}
          >
            X
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-3">
            <li>
              {/* Dashboard punya class khusus biar beda dikit */}
              <Link
                to="/"
                className={
                  location.pathname === "/"
                    ? "block font-bold uppercase border-[3px] p-2 bg-pop-dark text-white border-pop-dark shadow-brutal-sm translate-x-[-4px] translate-y-[-4px]"
                    : "block font-bold uppercase border-[3px] p-2 bg-pop-dark text-white border-transparent hover:border-pop-dark hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-sm transition-all"
                }
              >
                DASHBOARD
              </Link>
            </li>
            <li>
              <Link to="/categories" className={getMenuClass("/categories")}>
                Kategori
              </Link>
            </li>
            <li>
              <Link to="/products" className={getMenuClass("/products")}>
                Produk
              </Link>
            </li>
            <li>
              <Link to="/suppliers" className={getMenuClass("/suppliers")}>
                Supplier
              </Link>
            </li>
            <li>
              <Link to="/branches" className={getMenuClass("/branches")}>
                Cabang
              </Link>
            </li>
            <li>
              <Link to="/inventory" className={getMenuClass("/inventory")}>
                Inventory Stok
              </Link>
            </li>
            <li>
              <Link to="/po" className={getMenuClass("/po")}>
                Purchase Order
              </Link>
            </li>
            <li>
              <Link
                to="/activity-logs"
                className={getMenuClass("/activity-logs")}
              >
                Activity Logs
              </Link>
            </li>
            <li>
              <Link to="/reports" className={getMenuClass("/reports")}>
                Laporan Bisnis
              </Link>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t-[3px] border-pop-dark bg-white">
          <button
            onClick={handleLogout}
            className="w-full bg-pop-red text-white btn-brutal uppercase tracking-widest text-sm font-bold"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* HEADER */}
        <header className="bg-white border-b-[3px] border-pop-dark p-4 flex justify-between md:justify-end items-center shadow-sm relative z-20">
          <button
            className="md:hidden bg-pop-cyan border-[3px] border-pop-dark px-3 py-1 font-bold shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
            onClick={() => setIsSidebarOpen(true)}
          >
            ☰ MENU
          </button>

          <div className="flex items-center">
            <div className="relative mr-4 md:mr-6">
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 bg-pop-yellow border-[3px] border-pop-dark hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform shadow-brutal-sm"
              >
                <span className="text-xl">🔔</span>
                {notifications.length > 0 && (
                  <span className="absolute -top-3 -right-3 bg-pop-red text-white text-xs font-bold border-[2px] border-pop-dark w-6 h-6 flex items-center justify-center rounded-full animate-bounce">
                    {notifications.length}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-4 w-72 md:w-80 bg-white border-[3px] border-pop-dark shadow-brutal z-50">
                  <div className="bg-pop-dark text-white p-3 border-b-[3px] border-pop-dark flex justify-between items-center">
                    <h3 className="font-heading font-bold uppercase text-sm md:text-base">
                      Peringatan
                    </h3>
                    <span className="text-xs font-bold bg-pop-red px-2 py-1">
                      {notifications.length} Baru
                    </span>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center font-bold text-gray-500">
                        Aman cuy! Gak ada notif.
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.ID}
                          className="p-4 border-b-[3px] border-pop-dark bg-pop-yellow hover:bg-yellow-300 transition-colors"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-xs md:text-sm uppercase pr-2">
                              {notif.Title}
                            </h4>
                            <button
                              onClick={() => markAsRead(notif.ID)}
                              className="text-[10px] bg-white border-[2px] border-pop-dark px-2 py-1 font-bold hover:bg-pop-red hover:text-white transition-colors shadow-brutal-sm shrink-0"
                            >
                              Tutup
                            </button>
                          </div>
                          <p className="text-xs md:text-sm font-medium">
                            {notif.Message}
                          </p>
                          <span className="text-[10px] md:text-xs font-bold text-gray-700 mt-2 block">
                            {new Date(notif.CreatedAt).toLocaleString("id-ID")}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="font-bold border-[3px] border-pop-dark px-3 py-1 md:px-4 md:py-2 bg-pop-cyan shadow-brutal-sm uppercase text-xs md:text-sm">
              Admin
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="flex-1 overflow-auto p-4 md:p-8 bg-pop-bg">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
