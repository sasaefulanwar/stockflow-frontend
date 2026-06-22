import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import MainLayout from "./layouts/MainLayout";
import Register from "./pages/Register";
import Login from "./pages/Login";
import CategoryPage from "./pages/Category";
import ProductList from "./pages/ProductList";
import ProtectedRoute from "./components/ProtectedRoute";

import ProductCreate from "./pages/ProductCreate";
import ProductEdit from "./pages/ProductEdit";

import SupplierList from "./pages/SupplierList";
import SupplierCreate from "./pages/SupplierCreate";
import SupplierEdit from "./pages/SupplierEdit";

import BranchList from "./pages/BranchList";
import BranchCreate from "./pages/BranchCreate";
import BranchEdit from "./pages/BranchEdit";

import InventoryList from "./pages/InventoryList";
import InventoryAdjust from "./pages/InventoryAdjust";

import OrderList from "./pages/OrderList";
import OrderCreate from "./pages/OrderCreate";

import Dashboard from "./pages/Dashboard";

import ActivityLog from "./pages/ActivityLog";

import Reports from "./pages/Reports";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            className:
              "border-[3px] border-pop-dark font-bold font-body rounded-none shadow-brutal-sm",
            style: { background: "#fff", color: "#111" },
            success: { style: { background: "#5CE1E6" } }, // Cyan
            error: { style: { background: "#FF5757", color: "#fff" } }, // Merah
          }}
        />
        <Routes>
          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />

              <Route path="categories" element={<CategoryPage />} />

              <Route path="products" element={<ProductList />} />

              <Route path="products/create" element={<ProductCreate />} />

              <Route path="products/edit/:id" element={<ProductEdit />} />

              <Route path="suppliers" element={<SupplierList />} />

              <Route path="suppliers/create" element={<SupplierCreate />} />

              <Route path="suppliers/edit/:id" element={<SupplierEdit />} />

              <Route path="branches" element={<BranchList />} />

              <Route path="branches/create" element={<BranchCreate />} />

              <Route path="branches/edit/:id" element={<BranchEdit />} />

              <Route path="inventory" element={<InventoryList />} />

              <Route path="inventory/adjust" element={<InventoryAdjust />} />

              <Route path="po" element={<OrderList />} />

              <Route path="po/create" element={<OrderCreate />} />

              <Route path="activity-logs" element={<ActivityLog />} />

              <Route path="reports" element={<Reports />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
