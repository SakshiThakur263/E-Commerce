import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  IndianRupee,
  ShoppingBag,
  Users,
  Package,
  Tag,
  Plus,
  Pencil,
  Trash2,
  X,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

const EMPTY_FORM = {
  name: '',
  category: 'Tights',
  collection: 'Signature Sheer',
  price: 1399,
  originalPrice: 1699,
  denier: '20 Denier Matte Sheer',
  stock: 40,
  sku: 'LEO-NEW-01',
  badge: 'New',
  description: '',
  image: '/images/prod-sheer-tights.jpg',
};

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    customers,
    coupons,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    addCoupon,
    toggleCouponActive,
    deleteCoupon,
  } = useStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountPercent: 15,
    minOrder: 1500,
    description: '',
  });

  const totalSales = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const lowStockCount = useMemo(
    () => products.filter((p) => p.stock < 35).length,
    [products]
  );

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingId(prod.id);
    setForm({
      name: prod.name,
      category: prod.category,
      collection: prod.collection,
      price: prod.price,
      originalPrice: prod.originalPrice || prod.price,
      denier: prod.denier,
      stock: prod.stock,
      sku: prod.sku,
      badge: prod.badge || '',
      description: prod.description,
      image: prod.images?.[0] || '/images/prod-sheer-tights.jpg',
    });
    setModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const discountPercent =
      form.originalPrice > form.price
        ? Math.round(((form.originalPrice - form.price) / form.originalPrice) * 100)
        : 0;

    const payload = {
      name: form.name,
      category: form.category,
      collection: form.collection,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice),
      discountPercent,
      denier: form.denier,
      stock: Number(form.stock),
      sku: form.sku,
      badge: form.badge || null,
      isNew: form.badge === 'New',
      isBestSeller: form.badge === 'Best Seller',
      description: form.description,
      images: [form.image],
      colors: [
        { name: 'Blush Rose', hex: '#E3B6C0' },
        { name: 'Burgundy', hex: '#6B1D2F' },
        { name: 'Noir', hex: '#161213' },
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!newCoupon.code.trim()) return;
    addCoupon({
      ...newCoupon,
      discountPercent: Number(newCoupon.discountPercent),
      minOrder: Number(newCoupon.minOrder),
    });
    setNewCoupon({ code: '', discountPercent: 15, minOrder: 1500, description: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
            Arihant Hosiery Control Center
          </p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-[#161213]">
            Admin Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#6B1D2F] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#4F1321] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add New Product
        </button>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Total Sales',
            value: formatPrice(totalSales),
            delta: '+18.4% vs last month',
            icon: IndianRupee,
          },
          {
            label: 'Total Orders',
            value: orders.length,
            delta: `${orders.filter((o) => o.status === 'Pending' || o.status === 'Processing').length} active fulfillment`,
            icon: ShoppingBag,
          },
          {
            label: 'Total Customers',
            value: customers.length,
            delta: '2 Atelier VIP members',
            icon: Users,
          },
          {
            label: 'Catalog & Stock',
            value: `${products.length} SKUs`,
            delta: `${lowStockCount} low stock alerts`,
            icon: Package,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-3xl bg-white p-6 border border-[#E8DDD2] shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C5355]">
                {kpi.label}
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5DADF]/60 text-[#6B1D2F]">
                <kpi.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 font-display text-3xl font-semibold text-[#161213]">
              {kpi.value}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-[#6B1D2F]">
              <TrendingUp className="h-3 w-3" /> {kpi.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E8DDD2] pb-3">
        {[
          { id: 'overview', label: 'Products & Inventory' },
          { id: 'orders', label: `Orders (${orders.length})` },
          { id: 'customers', label: `Customers (${customers.length})` },
          { id: 'coupons', label: `Discounts & Coupons (${coupons.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#161213] text-[#FBF9F6]'
                : 'bg-[#F4EDE5] text-[#5C5355] hover:text-[#161213]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PRODUCTS & INVENTORY */}
      {activeTab === 'overview' && (
        <div className="overflow-hidden rounded-3xl bg-white border border-[#E8DDD2]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4EDE5] text-[11px] font-semibold uppercase tracking-wider text-[#5C5355]">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-4 py-4">Category</th>
                  <th className="px-4 py-4">SKU</th>
                  <th className="px-4 py-4">Price</th>
                  <th className="px-4 py-4">Inventory</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDD2]/70">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FBF9F6]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images?.[0]}
                          alt={p.name}
                          className="h-12 w-10 rounded-lg object-cover bg-[#F4EDE5]"
                        />
                        <div>
                          <p className="font-medium text-[#161213]">{p.name}</p>
                          <p className="text-xs text-[#8C7F82]">{p.denier}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#5C5355]">{p.category}</td>
                    <td className="px-4 py-4 text-xs font-mono text-[#8C7F82]">{p.sku}</td>
                    <td className="px-4 py-4 font-semibold">{formatPrice(p.price)}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          value={p.stock}
                          onChange={(e) =>
                            updateProduct(p.id, { stock: Math.max(0, Number(e.target.value)) })
                          }
                          className="w-16 rounded-lg border border-[#D8C7B8] px-2 py-1 text-xs font-semibold text-center"
                        />
                        {p.stock < 35 && (
                          <span
                            title="Low inventory"
                            className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800"
                          >
                            <AlertTriangle className="h-3 w-3" /> Low
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="rounded-lg p-2 text-[#5C5355] hover:bg-[#F4EDE5] hover:text-[#161213] cursor-pointer"
                          title="Edit product"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          className="rounded-lg p-2 text-[#5C5355] hover:bg-red-50 hover:text-red-700 cursor-pointer"
                          title="Delete product"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {activeTab === 'orders' && (
        <div className="overflow-hidden rounded-3xl bg-white border border-[#E8DDD2]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4EDE5] text-[11px] font-semibold uppercase tracking-wider text-[#5C5355]">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-4 py-4">Customer</th>
                  <th className="px-4 py-4">Date</th>
                  <th className="px-4 py-4">Items</th>
                  <th className="px-4 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDD2]/70">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FBF9F6]">
                    <td className="px-6 py-4 font-semibold text-[#161213]">{ord.id}</td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-[#161213]">{ord.customerName}</p>
                      <p className="text-xs text-[#8C7F82]">{ord.customerEmail}</p>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#5C5355]">{ord.date}</td>
                    <td className="px-4 py-4 text-xs text-[#5C5355]">
                      {ord.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </td>
                    <td className="px-4 py-4 font-semibold text-[#6B1D2F]">
                      {formatPrice(ord.total)}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                        className="rounded-full border border-[#D8C7B8] bg-[#FBF9F6] px-3 py-1 text-xs font-semibold text-[#161213] cursor-pointer"
                      >
                        <option>Pending</option>
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMERS */}
      {activeTab === 'customers' && (
        <div className="overflow-hidden rounded-3xl bg-white border border-[#E8DDD2]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4EDE5] text-[11px] font-semibold uppercase tracking-wider text-[#5C5355]">
                <tr>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-4 py-4">City</th>
                  <th className="px-4 py-4">Orders</th>
                  <th className="px-4 py-4">Lifetime Spend</th>
                  <th className="px-6 py-4">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDD2]/70">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FBF9F6]">
                    <td className="px-6 py-4">
                      <p className="font-medium text-[#161213]">{c.name}</p>
                      <p className="text-xs text-[#8C7F82]">{c.email}</p>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#5C5355]">{c.city}</td>
                    <td className="px-4 py-4 font-medium">{c.ordersCount}</td>
                    <td className="px-4 py-4 font-semibold">{formatPrice(c.totalSpent)}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-[#F5DADF] px-3 py-1 text-xs font-semibold text-[#6B1D2F]">
                        {c.tier}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: COUPONS */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateCoupon}
            className="lg:col-span-4 rounded-3xl bg-[#F4EDE5]/70 p-6 border border-[#E8DDD2] space-y-4 h-fit"
          >
            <h2 className="font-display text-2xl font-semibold">Create Promo Code</h2>
            <div>
              <label className="block text-xs font-medium text-[#5C5355] mb-1">Code *</label>
              <input
                required
                type="text"
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                placeholder="FESTIVE25"
                className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm uppercase"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1">
                  Discount %
                </label>
                <input
                  required
                  type="number"
                  min={1}
                  max={80}
                  value={newCoupon.discountPercent}
                  onChange={(e) => setNewCoupon({ ...newCoupon, discountPercent: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1">
                  Min Order (₹)
                </label>
                <input
                  required
                  type="number"
                  min={0}
                  value={newCoupon.minOrder}
                  onChange={(e) => setNewCoupon({ ...newCoupon, minOrder: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C5355] mb-1">Description</label>
              <input
                type="text"
                value={newCoupon.description}
                onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                placeholder="Seasonal private invite"
                className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="h-11 w-full rounded-full bg-[#161213] text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] transition-colors cursor-pointer"
            >
              Launch Coupon
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-5 border border-[#E8DDD2]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5DADF] text-[#6B1D2F]">
                    <Tag className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-sm font-bold text-[#161213]">
                      {c.code}{' '}
                      <span className="ml-2 font-sans text-xs font-semibold text-[#6B1D2F]">
                        {c.discountPercent}% OFF
                      </span>
                    </p>
                    <p className="text-xs text-[#5C5355]">
                      {c.description} · Min order {formatPrice(c.minOrder)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCouponActive(c.code)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
                      c.active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {c.active ? 'Active' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCoupon(c.code)}
                    className="rounded-lg p-2 text-[#8C7F82] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#FBF9F6] p-6 sm:p-8 shadow-2xl border border-[#E8DDD2] max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E8DDD2] pb-3 mb-5">
              <h2 className="font-display text-2xl font-semibold">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 hover:bg-[#F4EDE5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1">
                  Product Title *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">Badge</label>
                  <select
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  >
                    <option value="">None</option>
                    <option value="New">New</option>
                    <option value="Best Seller">Best Seller</option>
                    <option value="Sale">Sale</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">Price (₹)</label>
                  <input
                    required
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">
                    Original (₹)
                  </label>
                  <input
                    type="number"
                    value={form.originalPrice}
                    onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">Stock</label>
                  <input
                    required
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">
                    Denier / Weave
                  </label>
                  <input
                    type="text"
                    value={form.denier}
                    onChange={(e) => setForm({ ...form, denier: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1">SKU</label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C7B8] bg-white p-3 text-sm"
                />
              </div>

              <button
                type="submit"
                className="h-11 w-full rounded-full bg-[#6B1D2F] text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#4F1321] cursor-pointer"
              >
                {editingId ? 'Save Changes' : 'Publish Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}
