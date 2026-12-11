
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  TrendingUp,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import { useAdminAuth } from "../context/AdminAuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function AdminDashboard() {
  const navigate = useNavigate();
  const { admin, logout } = useAdminAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Statistics
  const [statistics, setStatistics] = useState({
    ordersToday: 0,
    totalOrders: 0,
    bestSellingFlavour: "No orders yet",
    quantitySold: 0,
  });

  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  // Orders
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  // Status update
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalOrders: 0,
    totalPages: 0,
  });

  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch statistics
  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setStatsLoading(true);
        setStatsError("");

        const token = localStorage.getItem("adminToken");

        const response = await fetch(
          `${API_URL}/api/admin/statistics`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load statistics");
        }

        const result = data.stats;

        if (!result) {
          throw new Error("Statistics data not found.");
        }

        setStatistics({
          ordersToday: result.ordersToday ?? 0,
          totalOrders: result.totalOrders ?? 0,
          bestSellingFlavour:
            result.bestSellingFlavour?.name || "No orders yet",
          quantitySold:
            Number(result.bestSellingFlavour?.quantitySold) || 0,
        });
      } catch (error) {
        console.error("Statistics API Error:", error);
        setStatsError(error.message);
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  // Fetch orders with search, filters and pagination
  useEffect(() => {
    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        setOrdersLoading(true);
        setOrdersError("");

        const token = localStorage.getItem("adminToken");

        const params = new URLSearchParams({
          search,
          status: statusFilter,
          from: fromDate,
          to: toDate,
          page: String(page),
          limit: "10",
        });

        const response = await fetch(
          `${API_URL}/api/admin/orders?${params.toString()}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load orders");
        }

        setOrders(data.orders || []);

        setPagination({
          currentPage: data.pagination?.currentPage ?? page,
          limit: data.pagination?.limit ?? 10,
          totalOrders: data.pagination?.totalOrders ?? 0,
          totalPages: data.pagination?.totalPages ?? 0,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Orders API Error:", error);
          setOrdersError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setOrdersLoading(false);
        }
      }
    };

    fetchOrders();

    return () => controller.abort();
  }, [search, statusFilter, fromDate, toDate, page, refreshKey]);

  // Update order status
  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      setStatusMessage("");
      setStatusError("");

      const token = localStorage.getItem("adminToken");

      const response = await fetch(
        `${API_URL}/api/admin/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update order status"
        );
      }

      // Update the order in the dashboard after API success
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );

      setStatusMessage(
        `Order #${orderId} updated to ${newStatus}.`
      );
    } catch (error) {
      console.error("Status Update Error:", error);
      setStatusError(error.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  // Reset filters
  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  // Refresh orders
  const refreshOrders = () => {
    setPage(1);
    setSearch((current) => current);
    // Trigger a fresh request without changing filters.
    setRefreshKey((current) => current + 1);
  };

  const adminName =
    admin?.name || admin?.email || "Admin";

  // Statistics cards
  const stats = [
    {
      title: "Orders Today",
      value: statistics.ordersToday,
      description: "Orders received today",
      icon: ShoppingBag,
    },
    {
      title: "Total Orders",
      value: statistics.totalOrders,
      description: "All-time orders",
      icon: Package,
    },
    {
      title: "Best Selling Flavour",
      value: statistics.bestSellingFlavour,
      description:
        statistics.quantitySold > 0
          ? `${statistics.quantitySold} cans sold`
          : "Most popular flavour",
      icon: TrendingUp,
    },
  ];

  // Status badge styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Packed":
        return "bg-yellow-400/10 text-yellow-400 border-yellow-400/20";
      case "Shipped":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-[#111111] text-white">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-[#191919] border-r border-white/10 flex flex-col transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        <div className="h-20 px-7 flex items-center justify-between border-b border-white/10">
          <h1 className="text-3xl font-black italic tracking-tighter">
            GULLY<span className="text-yellow-400">POP</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-5 flex-1">
          <p className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase mb-5">
            Main Menu
          </p>

          <nav className="space-y-2">
            <a
              href="#dashboard"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-yellow-400 text-black font-bold"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </a>

            <a
              href="#orders"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition"
            >
              <ShoppingBag size={19} />
              Orders
            </a>
          </nav>
        </div>

        <div className="p-5 border-t border-white/10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-yellow-400 text-black flex items-center justify-center font-black text-lg">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">
                {adminName}
              </p>
              <p className="text-xs text-gray-500">
                Administrator
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut size={18} />
            <span className="font-semibold text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-72" id="dashboard">

        {/* Header */}
        <header className="h-20 px-5 sm:px-8 flex items-center justify-between border-b border-white/10 bg-[#151515] sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-300"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-lg sm:text-xl font-bold">
                Dashboard
              </h2>
              <p className="text-xs text-gray-500 hidden sm:block">
                Manage your GULLY POP store
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden sm:flex items-center gap-2 text-gray-400 text-sm">
              <CalendarDays size={16} />
              <span>Store Overview</span>
            </div>

            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400">
              <Bell size={19} />
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8 max-w-[1600px] mx-auto">

          {/* Welcome */}
          <section className="mb-8">
            <p className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-2">
              Welcome Back!
            </p>

            <h1 className="text-2xl sm:text-3xl font-black">
              Let's check your store.
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Here's what's happening with your GULLY POP orders.
            </p>
          </section>

          {/* Statistics Error */}
          {statsError && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              Unable to load statistics: {statsError}
            </div>
          )}

          {/* Statistics Cards */}
<section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">
  {stats.map((stat) => {
    const Icon = stat.icon;
    const isBestSelling = stat.title === "Best Selling Flavour";

    return (
      <div
        key={stat.title}
        className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6 hover:border-yellow-400/40 transition duration-300"
      >
        <div className="flex items-center justify-between mb-7">
          <p className="text-sm text-gray-400 font-medium tracking-wide">
            {stat.title}
          </p>

          <div className="w-11 h-11 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400">
            <Icon size={20} strokeWidth={1.8} />
          </div>
        </div>

        <h3
          className={`font-semibold text-gray-100 leading-tight tracking-tight mb-3 ${
            isBestSelling
              ? "text-2xl sm:text-3xl"
              : "text-4xl"
          }`}
        >
          {statsLoading ? "..." : stat.value}
        </h3>

        <p className="text-xs text-gray-500 font-normal tracking-wide">
          {statsLoading ? "Loading..." : stat.description}
        </p>
      </div>
    );
  })}
</section>

          {/* Orders Section */}
          <section id="orders">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold">
                  Orders Management
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  View and manage customer orders.
                </p>
              </div>

              <button
                onClick={refreshOrders}
                className="flex items-center justify-center gap-2 bg-[#1b1b1b] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 hover:border-yellow-400/40 transition"
              >
                <RefreshCw size={16} />
                Refresh Orders
              </button>
            </div>

            {/* Search and Filters */}
            <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-4 sm:p-5 mb-5">

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

                {/* Search */}
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="text"
                    placeholder="Search customer or phone..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-yellow-400"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400"
                >
                  <option value="">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Packed">Packed</option>
                  <option value="Shipped">Shipped</option>
                </select>

                {/* From Date */}
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                    setPage(1);
                  }}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400"
                  aria-label="From date"
                />

                {/* To Date */}
                <input
                  type="date"
                  value={toDate}
                  min={fromDate || undefined}
                  onChange={(e) => {
                    setToDate(e.target.value);
                    setPage(1);
                  }}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400"
                  aria-label="To date"
                />

              </div>

              <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
                <p className="text-xs text-gray-500">
                  {pagination.totalOrders} order(s) found
                </p>

                <button
                  onClick={clearFilters}
                  className="text-sm text-yellow-400 hover:text-yellow-300 font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            {/* Status Update Messages */}
            {statusMessage && (
              <div className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
                {statusMessage}
              </div>
            )}

            {statusError && (
              <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {statusError}
              </div>
            )}

            {/* Orders Error */}
            {ordersError && (
              <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                Unable to load orders: {ordersError}
              </div>
            )}

            {/* Orders Table */}
            <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl overflow-hidden">

              <div className="overflow-x-auto">

                <table className="w-full min-w-[950px] text-left">

                  <thead className="bg-[#222222] border-b border-white/10">
                    <tr>
                      <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                        Order ID
                      </th>

                      <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                        Customer
                      </th>

                      <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                        Products
                      </th>

                      <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                        Total
                      </th>

                      <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                        Date
                      </th>

                      <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">

                    {ordersLoading ? (
                      <tr>
                        <td colSpan="6" className="text-center py-16">
                          <div className="w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                          <p className="text-sm text-gray-500">
                            Loading orders...
                          </p>
                        </td>
                      </tr>
                    ) : orders.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-16">
                          <ShoppingBag
                            size={34}
                            className="mx-auto mb-4 text-gray-600"
                          />
                          <p className="font-semibold text-gray-300">
                            No orders found
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            Try changing your search or filters.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => (
                        <tr
                          key={order.id}
                          className="hover:bg-white/[0.02] transition"
                        >

                          <td className="px-5 py-5">
                            <span className="font-bold text-yellow-400">
                              #{order.id}
                            </span>
                          </td>

                          <td className="px-5 py-5">
                            <p className="font-semibold text-white">
                              {order.customerName}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {order.phone}
                            </p>
                          </td>

                          <td className="px-5 py-5">
                            <div className="space-y-2">
                              {(order.items || []).map((item, index) => (
                                <div
                                  key={`${order.id}-${item.flavour}-${index}`}
                                  className="text-sm"
                                >
                                  <span className="text-gray-200">
                                    {item.flavour}
                                  </span>
                                  <span className="text-gray-500 ml-2">
                                    × {item.quantity}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </td>

                          <td className="px-5 py-5 font-bold text-white">
                            {formatCurrency(order.totalAmount)}
                          </td>

                          <td className="px-5 py-5 text-sm text-gray-400">
                            {formatDate(order.createdAt)}
                          </td>

                          <td className="px-5 py-5">
                            <div className="flex items-center gap-2">
                              <select
                                value={order.status}
                                disabled={updatingOrderId === order.id}
                                onChange={(e) =>
                                  handleStatusUpdate(
                                    order.id,
                                    e.target.value
                                  )
                                }
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold outline-none cursor-pointer bg-[#111111] ${getStatusStyle(
                                  order.status
                                )} disabled:opacity-50 disabled:cursor-not-allowed`}
                              >
                                <option value="New">New</option>
                                <option value="Packed">Packed</option>
                                <option value="Shipped">Shipped</option>
                              </select>

                              {updatingOrderId === order.id && (
                                <div className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
                              )}
                            </div>
                          </td>

                        </tr>
                      ))
                    )}

                  </tbody>
                </table>

              </div>

              {/* Pagination */}
              <div className="border-t border-white/10 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">

                <p className="text-sm text-gray-500">
                  Page {pagination.currentPage} of{" "}
                  {Math.max(pagination.totalPages, 1)}
                  {" "}· {pagination.totalOrders} total orders
                </p>

                <div className="flex items-center gap-3">

                  <button
                    disabled={page <= 1 || ordersLoading}
                    onClick={() => setPage((current) => current - 1)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-sm text-gray-300 hover:border-yellow-400 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    disabled={
                      page >= pagination.totalPages || ordersLoading
                    }
                    onClick={() => setPage((current) => current + 1)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-sm text-gray-300 hover:border-yellow-400 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>

                </div>
              </div>

            </div>

          </section>

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-white/10 text-center">
            <p className="text-xs text-gray-600">
              GULLY POP Admin Panel · Stay wild. Keep poppin.
            </p>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
