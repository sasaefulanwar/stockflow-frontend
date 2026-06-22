import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company_name: "",
    company_email: "",
    company_phone: "",
    owner_name: "",
    owner_email: "",
    owner_password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axiosClient.post("/api/v1/auth/register", formData);
      toast.success("Workspace berhasil dibuat! Silakan login. 🚀");
      navigate("/login");
    } catch (err: any) {
      const errMsg =
        err.response?.data?.message || "Terjadi kesalahan saat registrasi";
      setError(errMsg);
      toast.error("Registrasi Gagal!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pop-bg flex items-center justify-center p-6 font-body text-pop-dark">
      <div className="grid lg:grid-cols-2 gap-10 items-center max-w-7xl w-full">
        {/* LEFT SIDE */}
        <div className="hidden lg:block">
          <div className="bg-pop-cyan border-[3px] border-pop-dark shadow-brutal p-8 hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform">
            <div className="inline-block bg-white border-[3px] border-pop-dark px-4 py-2 font-black text-xl mb-6 shadow-brutal-sm">
              🚀 STOCKFLOW
            </div>

            <h1 className="text-6xl font-heading font-black leading-tight uppercase tracking-tighter">
              Start Managing
              <br />
              Inventory
              <br />
              Smarter.
            </h1>

            <p className="mt-6 text-lg font-bold max-w-md bg-white p-2 border-[3px] border-pop-dark inline-block shadow-brutal-sm">
              Create your company workspace and manage products, suppliers,
              purchase orders, and inventory in one place.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <div className="bg-pop-yellow border-[3px] border-pop-dark shadow-brutal-sm px-4 py-3 font-bold uppercase hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform cursor-default">
                📦 Products
              </div>

              <div className="bg-white border-[3px] border-pop-dark shadow-brutal-sm px-4 py-3 font-bold uppercase hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform cursor-default">
                🏢 Multi Branch
              </div>

              <div className="bg-pop-red text-white border-[3px] border-pop-dark shadow-brutal-sm px-4 py-3 font-bold uppercase hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform cursor-default">
                📈 Reports
              </div>
            </div>
          </div>
        </div>

        {/* REGISTER CARD */}
        <div className="card-brutal bg-white max-w-xl w-full mx-auto">
          <div className="text-center mb-8">
            <div className="inline-block bg-pop-yellow border-[3px] border-pop-dark shadow-brutal-sm px-4 py-2 font-black text-xl uppercase">
              📦 STOCKFLOW
            </div>

            <h2 className="text-3xl mt-6 font-heading font-black uppercase tracking-tight">
              Create Your Workspace
            </h2>

            <p className="mt-2 font-bold text-gray-600">
              Set up your company in less than 2 minutes.
            </p>
          </div>

          {error && (
            <div className="bg-pop-red text-white border-[3px] border-pop-dark shadow-brutal-sm p-3 mb-6 font-bold uppercase">
              ⚠ REGISTRATION FAILED
              <br />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* COMPANY */}
            <div>
              <label className="block mb-2 font-bold uppercase text-sm">
                Company Name *
              </label>
              <input
                type="text"
                name="company_name"
                required
                onChange={handleChange}
                className="w-full p-3 border-[3px] border-pop-dark bg-white focus:bg-pop-yellow outline-none font-bold transition-colors"
                placeholder="Ex: PT. Maju Mundur"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 font-bold uppercase text-sm">
                  Company Email *
                </label>
                <input
                  type="email"
                  name="company_email"
                  required
                  onChange={handleChange}
                  className="w-full p-3 border-[3px] border-pop-dark bg-white focus:bg-pop-yellow outline-none font-bold transition-colors"
                  placeholder="hello@company.com"
                />
              </div>

              <div>
                <label className="block mb-2 font-bold uppercase text-sm">
                  Company Phone *
                </label>
                <input
                  type="text"
                  name="company_phone"
                  required
                  onChange={handleChange}
                  className="w-full p-3 border-[3px] border-pop-dark bg-white focus:bg-pop-yellow outline-none font-bold transition-colors"
                  placeholder="021-xxxxxx"
                />
              </div>
            </div>

            {/* DIVIDER */}
            <div className="border-t-[3px] border-pop-dark pt-5 mt-4">
              <h3 className="font-heading text-xl font-black mb-4 uppercase bg-pop-dark text-white inline-block px-3 py-1">
                👤 Owner Account
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block mb-2 font-bold uppercase text-sm">
                    Owner Name *
                  </label>
                  <input
                    type="text"
                    name="owner_name"
                    required
                    onChange={handleChange}
                    className="w-full p-3 border-[3px] border-pop-dark bg-white focus:bg-pop-yellow outline-none font-bold transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-bold uppercase text-sm">
                    Owner Email (For Login) *
                  </label>
                  <input
                    type="email"
                    name="owner_email"
                    required
                    onChange={handleChange}
                    className="w-full p-3 border-[3px] border-pop-dark bg-white focus:bg-pop-yellow outline-none font-bold transition-colors"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-bold uppercase text-sm">
                    Password *
                  </label>
                  <input
                    type="password"
                    name="owner_password"
                    required
                    minLength={6}
                    onChange={handleChange}
                    className="w-full p-3 border-[3px] border-pop-dark bg-white focus:bg-pop-yellow outline-none font-bold transition-colors"
                    placeholder="Minimum 6 characters"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-brutal bg-pop-yellow w-full text-xl uppercase tracking-widest mt-6 py-4"
            >
              {loading ? "Creating Workspace..." : "🚀 Create Workspace"}
            </button>
          </form>

          <div className="mt-6 text-center border-[3px] border-pop-dark p-3 bg-pop-bg font-bold">
            <p>Already have an account?</p>
            <Link
              to="/login"
              className="inline-block mt-1 text-pop-cyan bg-pop-dark px-3 py-1 hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform shadow-brutal-sm"
            >
              LOGIN HERE →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
