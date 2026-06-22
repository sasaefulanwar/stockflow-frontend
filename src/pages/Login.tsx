import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axiosClient.post("/api/v1/auth/login", formData);
      const { access_token, refresh_token } = response.data.data;

      login(access_token, refresh_token);

      navigate("/");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Login gagal, periksa email dan password Anda.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pop-bg flex items-center justify-center p-6">
      <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl w-full">
        {/* LEFT SIDE */}
        <div className="hidden lg:block">
          <div className="bg-pop-yellow border-[3px] border-pop-dark shadow-brutal p-8">
            <div className="inline-block bg-white border-[3px] border-pop-dark px-4 py-2 font-black text-xl mb-6">
              📦 STOCKFLOW
            </div>

            <h1 className="text-6xl font-heading font-black leading-tight">
              Inventory
              <br />
              Management
              <br />
              But Make It Fun.
            </h1>

            <p className="mt-6 text-lg font-medium max-w-md">
              Track stock, suppliers, purchase orders, and inventory movement
              without boring dashboards.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <div className="bg-white border-[3px] border-pop-dark shadow-brutal-sm px-4 py-3 font-bold">
                📦 Products
              </div>

              <div className="bg-pop-cyan border-[3px] border-pop-dark shadow-brutal-sm px-4 py-3 font-bold">
                🚚 Suppliers
              </div>

              <div className="bg-pop-red border-[3px] border-pop-dark shadow-brutal-sm px-4 py-3 font-bold">
                📈 Reports
              </div>
            </div>
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="card-brutal max-w-md w-full mx-auto">
          <div className="text-center mb-8">
            <div className="inline-block bg-pop-yellow border-[3px] border-pop-dark shadow-brutal-sm px-4 py-2 font-black text-xl">
              📦 STOCKFLOW
            </div>

            <h2 className="text-3xl mt-6 font-heading font-black">
              Welcome Back!
            </h2>

            <p className="mt-2 font-medium">Login and manage your inventory.</p>
          </div>

          {error && (
            <div className="bg-pop-red border-[3px] border-pop-dark shadow-brutal-sm p-3 mb-6 font-bold">
              ⚠ LOGIN FAILED
              <br />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2 font-bold">Email</label>

              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                className="
                  w-full
                  p-3
                  border-[3px]
                  border-pop-dark
                  bg-white
                  rounded-none
                  outline-none
                  focus:bg-pop-yellow
                "
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">Password</label>

              <input
                type="password"
                name="password"
                required
                onChange={handleChange}
                className="
                  w-full
                  p-3
                  border-[3px]
                  border-pop-dark
                  bg-white
                  rounded-none
                  outline-none
                  focus:bg-pop-yellow
                "
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                btn-brutal
                bg-pop-yellow
                w-full
                text-lg
                disabled:opacity-50
              "
            >
              {loading ? "Processing..." : "🚀 Login"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-medium">Don't have a company account?</p>

            <Link
              to="/register"
              className="
                inline-block
                mt-2
                font-black
                text-pop-red
                underline
              "
            >
              Register Tenant →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
