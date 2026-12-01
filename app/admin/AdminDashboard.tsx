"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: string;
  total: number;
  status: string;
  createdAt: string;
};

type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
  status: string;
  stock: number;
  rating: number;
  reviews: number;
  description?: string;
};

type SiteSettings = {
  whatsappNumber: string;
  defaultGreeting: string;
  instagramUrl: string;
  tiktokUrl: string;
};

type Tab = "orders" | "products" | "settings";

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    whatsappNumber: "",
    defaultGreeting: "Hello",
    instagramUrl: "",
    tiktokUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/orders")
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          router.push("/");
          return;
        }
        return res.json();
      })
      .then((data: Order[]) => {
        if (!cancelled) {
          setOrders(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Failed to load orders");
          setLoading(false);
        }
      });
    fetch("/api/products").then((res) => res.json()).then((data: Product[]) => {
      if (!cancelled) setProducts(data);
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data: SiteSettings) => {
        if (!cancelled) setSettings(data);
      })
    return () => {
      cancelled = true;
    };
  }, [router]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 2,
    }).format(price).replace("PKR", "Rs.");

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
      }
    } catch {
      setError("Failed to update order status");
    }
  };

  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const stock = formData.get("stock") as string;
    const category = formData.get("category") as string;
    const status = formData.get("status") as string;
    const image = formData.get("image") as string;
    const description = formData.get("description") as string;

    if (editingProduct) {
      await fetch(`/api/products?id=${editingProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, stock, category, status, image, description }),
      });
      setEditingProduct(null);
    } else {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, stock, category, status, image }),
      });
    }
    setShowAddProduct(false);
    // Refresh products
    fetch("/api/products").then((res) => res.json()).then((data: Product[]) => setProducts(data));
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products?id=${id}`, { method: "DELETE" });
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleSaveSettings = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        whatsappNumber: formData.get("whatsappNumber"),
        defaultGreeting: formData.get("defaultGreeting"),
        instagramUrl: formData.get("instagramUrl"),
        tiktokUrl: formData.get("tiktokUrl"),
      }),
    });
    setSettings({
      whatsappNumber: formData.get("whatsappNumber") as string,
      defaultGreeting: formData.get("defaultGreeting") as string,
      instagramUrl: formData.get("instagramUrl") as string,
      tiktokUrl: formData.get("tiktokUrl") as string,
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-accent font-sans">
        <main className="flex-1 max-w-4xl mx-auto px-4 py-12 flex items-center justify-center">
          <p className="text-[#0f172a]/60">Loading admin dashboard...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen bg-accent font-sans">
        <main className="flex-1 max-w-4xl mx-auto px-4 py-12">
          <div className="bg-white rounded-xl border border-solid border-accent p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-[#0f172a] mb-4">Admin Dashboard</h1>
            <p className="text-red-600">{error}</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-accent font-sans">
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-[#0f172a]">Admin Dashboard</h1>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("orders")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === "orders" ? "bg-primary text-white" : "bg-white text-[#0f172a] border border-solid border-accent hover:bg-accent/50"
              }`}
            >
              Orders
            </button>
            <button
              type="button"
              onClick={() => setTab("products")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === "products" ? "bg-primary text-white" : "bg-white text-[#0f172a] border border-solid border-accent hover:bg-accent/50"
              }`}
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => setTab("settings")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === "settings" ? "bg-primary text-white" : "bg-white text-[#0f172a] border border-solid border-accent hover:bg-accent/50"
              }`}
            >
              Settings
            </button>
          </div>
        </div>

        {/* Orders Tab */}
        {tab === "orders" && (
          <div className="bg-white rounded-xl border border-solid border-accent shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-accent/50 border-b border-solid border-accent">
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Order ID</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Customer</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Phone</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Email</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Items</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Total</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Status</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Date</th>
                </tr>
              </thead>
              <tbody>
                {(orders?.length ?? 0) === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-6 text-center text-[#0f172a]/50">
                      No orders yet.
                    </td>
                  </tr>
                ) : (
                  orders?.map((order) => (
                    <tr key={order.id} className="border-b border-solid border-accent/50 last:border-0">
                      <td className="px-4 py-3 text-sm text-[#0f172a]">{order.id}</td>
                      <td className="px-4 py-3 text-sm text-[#0f172a]">{order.customerName}</td>
                      <td className="px-4 py-3 text-sm text-accent/70">{order.customerPhone}</td>
                      <td className="px-4 py-3 text-sm text-accent/70">{order.customerEmail}</td>
                      <td className="px-4 py-3 text-sm text-accent/70 max-w-[200px] truncate">
                        {order.items}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-[#0f172a]">
                        Rs. {order.total.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="text-xs border border-solid border-accent rounded px-2 py-1 bg-white"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-sm text-accent/60">{order.createdAt}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Products Tab */}
        {tab === "products" && (
          <>
            <div className="p-6 border-b border-solid border-accent">
              <h2 className="text-lg font-bold text-[#0f172a] mb-4">Manage Products</h2>
              {showAddProduct || editingProduct ? (
                <form onSubmit={handleSaveProduct} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Product Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={editingProduct?.name || ""}
                      required
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name="price"
                      defaultValue={editingProduct?.price || ""}
                      required
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Stock Quantity
                    </label>
                    <input
                      type="number"
                      name="stock"
                      defaultValue={editingProduct?.stock ?? 0}
                      required
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      defaultValue={editingProduct?.category || "weight-loss"}
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    >
                      <option value="weight-loss">Weight Loss</option>
                      <option value="health-guides">Health Guides</option>
                      <option value="top-selling">Top Selling</option>
                      <option value="collection">Collection</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Status
                    </label>
                    <select
                      name="status"
                      defaultValue={editingProduct?.status || "in-stock"}
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    >
                      <option value="in-stock">In Stock</option>
                      <option value="sale">Sale</option>
                      <option value="sold-out">Sold Out</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Image URL
                    </label>
                    <input
                      type="text"
                      name="image"
                      defaultValue={editingProduct?.image || ""}
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-1">
                      Description
                    </label>
                    <textarea
                      name="description"
                      defaultValue={editingProduct?.description || ""}
                      rows={2}
                      className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-bold text-sm transition-all bg-primary text-white hover:bg-secondary"
                    >
                      {editingProduct ? "Update Product" : "Add Product"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddProduct(false);
                        setEditingProduct(null);
                      }}
                      className="px-4 py-3 rounded-lg text-sm text-accent border border-solid border-accent hover:bg-accent/50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAddProduct(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-white text-sm font-medium hover:bg-secondary transition-colors"
                >
                  + Add Product
                </button>
              )}
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-accent/50 border-b border-solid border-accent">
                    <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Name</th>
                    <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Price</th>
                    <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Stock</th>
                    <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Category</th>
                    <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Status</th>
                    <th className="px-4 py-3 text-sm font-semibold text-[#0f172a]/70">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(products?.length ?? 0) === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-[#0f172a]/50">
                        No products yet.
                      </td>
                    </tr>
                  ) : (
                    products?.map((product) => (
                      <tr key={product.id} className="border-b border-solid border-accent/50 last:border-0">
                        <td className="px-4 py-3 text-sm text-[#0f172a]">{product.name}</td>
                        <td className="px-4 py-3 text-sm text-[#0f172a]">
                          Rs. {product.price.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#0f172a]">{product.stock}</td>
                        <td className="px-4 py-3 text-sm text-accent/70 capitalize">
                          {product.category}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700">
                            {product.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(product)}
                            className="text-sm text-primary hover:text-primary/80 font-medium mr-2"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-sm text-red-600 hover:text-red-800 font-medium"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Settings Tab */}
        {tab === "settings" && (
          <div className="bg-white rounded-xl border border-solid border-accent shadow-sm overflow-hidden p-6">
            <h2 className="text-lg font-bold text-[#0f172a] mb-6">Site Settings</h2>
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-xl">
              <div>
                <label className="block text-sm font-medium text-[#0f172a] mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  name="whatsappNumber"
                  defaultValue={settings.whatsappNumber}
                  placeholder="+92 371 1327029"
                  className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                />
                <p className="text-xs text-accent/60 mt-1">
                  Used for the floating WhatsApp button and checkout links.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f172a] mb-1">
                  Default WhatsApp Message
                </label>
                <input
                  type="text"
                  name="defaultGreeting"
                  defaultValue={settings.defaultGreeting}
                  placeholder="Hello"
                  className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                />
                <p className="text-xs text-accent/60 mt-1">
                  Prefilled message when customers open WhatsApp chat.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f172a] mb-1">
                  Instagram URL
                </label>
                <input
                  type="url"
                  name="instagramUrl"
                  defaultValue={settings.instagramUrl}
                  placeholder="https://www.instagram.com/herbbo.commm"
                  className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f172a] mb-1">
                  TikTok URL
                </label>
                <input
                  type="url"
                  name="tiktokUrl"
                  defaultValue={settings.tiktokUrl}
                  placeholder="https://www.tiktok.com/@herbbo3242"
                  className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-bold text-sm transition-all bg-primary text-white hover:bg-secondary"
              >
                Save Settings
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
