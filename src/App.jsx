
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

import Home from "./pages/Home";
import ProductDetails from "../src/pages/ProductDetails";

import AdminLogin from "../src/pages/AdminLogin";
import AdminDashboard from "../src/pages/AdminDashboard";

import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollToTop />
        <AdminAuthProvider>
          <Routes>

            {/* Customer Website */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* Product Details */}
            <Route
              path="/shop/:productSlug"
              element={<ProductDetails />}
            />

            {/* Admin Login */}
            <Route
              path="/admin/login"
              element={<AdminLogin />}
            />

            {/* Protected Admin Dashboard */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedAdminRoute>
                  <AdminDashboard />
                </ProtectedAdminRoute>
              }
            />

          </Routes>
        </AdminAuthProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
