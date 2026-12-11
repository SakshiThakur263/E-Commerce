import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from '../data/products';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  PRODUCTS: 'arihant_products_v4',
  CART: 'arihant_cart_v4',
  WISHLIST: 'arihant_wishlist_v4',
  ORDERS: 'arihant_orders_v4',
  CUSTOMERS: 'arihant_customers_v4',
  COUPONS: 'arihant_coupons_v4',
  USER: 'arihant_user_v4',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState(() =>
    readStorage(STORAGE_KEYS.CART, [
      {
        key: 'p-01-M-Champagne Blush',
        productId: 'p-01',
        name: 'Velvet Touch 20D Sheer Tights',
        price: 1299,
        image: '/images/prod-sheer-tights.jpg',
        size: 'M',
        color: 'Champagne Blush',
        qty: 1,
      },
    ])
  );
  const [wishlist, setWishlist] = useState(() =>
    readStorage(STORAGE_KEYS.WISHLIST, ['p-02', 'p-07'])
  );
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [customers, setCustomers] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS)
  );
  const [coupons, setCoupons] = useState(() =>
    readStorage(STORAGE_KEYS.COUPONS, INITIAL_COUPONS)
  );
  const [user, setUser] = useState(() =>
    readStorage(STORAGE_KEYS.USER, {
      isAuthenticated: false,
      name: 'Ananya Sharma',
      email: 'ananya.sharma@ateliermail.in',
      role: 'customer',
    })
  );

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(coupons));
  }, [coupons]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  // Cart Actions
  const addToCart = (product, options = {}) => {
    const size = options.size || product.sizes?.[0] || 'M';
    const color = options.color || product.colors?.[0]?.name || 'Default';
    const qty = options.qty || 1;
    const key = `${product.id}-${size}-${color}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images?.[0],
          size,
          color,
          qty,
        },
      ];
    });

    showToast(`${product.name} added to your bag`);
    if (options.openDrawer !== false) {
      setIsCartOpen(true);
    }
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist Actions
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  // Coupon Actions
  const applyCoupon = (codeInput) => {
    const code = codeInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code && c.active);
    if (!found) {
      return { ok: false, message: 'Invalid or expired promo code.' };
    }
    if (cartSubtotal < found.minOrder) {
      return {
        ok: false,
        message: `Minimum order of ₹${found.minOrder.toLocaleString('en-IN')} required for ${found.code}.`,
      };
    }
    setAppliedCoupon(found);
    showToast(`Code ${found.code} applied (${found.discountPercent}% off)`);
    return { ok: true, message: `${found.discountPercent}% discount applied!` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  // Totals
  const FREE_SHIPPING_THRESHOLD = 1499;
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );
  const discountAmount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal < appliedCoupon.minOrder) return 0;
    return Math.round((cartSubtotal * appliedCoupon.discountPercent) / 100);
  }, [appliedCoupon, cartSubtotal]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    return cartSubtotal - discountAmount >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  }, [cart.length, cartSubtotal, discountAmount]);

  const cartTotal = useMemo(
    () => Math.max(0, Math.round(cartSubtotal - discountAmount + shippingCost)),
    [cartSubtotal, discountAmount, shippingCost]
  );

  // Checkout / Order Placement
  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: orderDetails.fullName,
      customerEmail: orderDetails.email,
      date: new Date().toISOString().slice(0, 10),
      items: cart.map((item) => ({
        productId: item.productId,
        name: item.name,
        qty: item.qty,
        price: item.price,
        size: item.size,
        color: item.color,
      })),
      subtotal: cartSubtotal,
      discount: discountAmount,
      shipping: shippingCost,
      total: cartTotal,
      status: 'Processing',
      address: `${orderDetails.address}, ${orderDetails.city}, ${orderDetails.postalCode}`,
      paymentMethod: orderDetails.paymentMethod || 'Card',
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Decrement product inventory
    setProducts((prev) =>
      prev.map((p) => {
        const boughtQty = cart
          .filter((c) => c.productId === p.id)
          .reduce((s, c) => s + c.qty, 0);
        return boughtQty > 0
          ? { ...p, stock: Math.max(0, p.stock - boughtQty) }
          : p;
      })
    );

    clearCart();
    showToast('Order placed! Confirmation sent.');
    return newOrder;
  };

  // Auth Actions
  const login = ({ email, name, role = 'customer' }) => {
    setUser({
      isAuthenticated: true,
      name: name || email.split('@')[0],
      email,
      role,
    });
    showToast(`Welcome back, ${name || email.split('@')[0]}`);
  };

  const logout = () => {
    setUser((prev) => ({ ...prev, isAuthenticated: false }));
    showToast('Signed out');
  };

  // Admin Product CRUD
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `p-${Date.now().toString().slice(-4)}`,
      slug: productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      rating: 5.0,
      reviewCount: 0,
      reviews: [],
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Created "${newProduct.name}"`);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast('Product updated');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product deleted');
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} marked ${status}`);
  };

  const addCoupon = (couponData) => {
    const code = couponData.code.trim().toUpperCase();
    setCoupons((prev) => [{ ...couponData, code, active: true }, ...prev]);
    showToast(`Coupon ${code} created`);
  };

  const toggleCouponActive = (code) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
    );
  };

  const deleteCoupon = (code) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showToast(`Coupon ${code} removed`);
  };

  const addProductReview = (productId, review) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextReviews = [
          {
            ...review,
            id: `rev-${Date.now()}`,
            date: new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: '2-digit',
              year: 'numeric',
            }),
            verified: true,
          },
          ...(p.reviews || []),
        ];
        return {
          ...p,
          reviews: nextReviews,
          reviewCount: (p.reviewCount || 0) + 1,
        };
      })
    );
    showToast('Thank you for your review');
  };

  const value = {
    products,
    cart,
    wishlist,
    orders,
    customers,
    coupons,
    user,
    appliedCoupon,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    toast,
    FREE_SHIPPING_THRESHOLD,
    cartCount,
    cartSubtotal,
    discountAmount,
    shippingCost,
    cartTotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    applyCoupon,
    removeCoupon,
    placeOrder,
    login,
    logout,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    addCoupon,
    toggleCouponActive,
    deleteCoupon,
    addProductReview,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
