import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Search, X, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { formatPrice } from '../utils/currency';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'S/M', 'M/L', 'XS/S', 'XL/XXL'];
const COLOR_FILTERS = [
  { label: 'Black / Noir', match: ['black', 'noir', 'obsidian'], hex: '#161213' },
  { label: 'Burgundy', match: ['burgundy', 'bordeaux'], hex: '#6B1D2F' },
  { label: 'Blush Pink', match: ['blush', 'rose'], hex: '#E3B6C0' },
  { label: 'Ivory / Cream', match: ['ivory', 'champagne', 'oatmeal'], hex: '#EFE4D6' },
  { label: 'Beige / Cappuccino', match: ['beige', 'sand', 'cappuccino', 'taupe', 'cocoa'], hex: '#C6A891' },
];

export default function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'All';
  const initialFilter = searchParams.get('filter') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [collectionTab, setCollectionTab] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState(6000);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortBy, setSortBy] = useState('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setCollectionTab(searchParams.get('filter') || 'all');
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const toggleSize = (sz) => {
    setSelectedSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const toggleColor = (label) => {
    setSelectedColors((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setCollectionTab('all');
    setSearchQuery('');
    setMaxPrice(6000);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy('popular');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All') {
      list = list.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (collectionTab === 'new') {
      list = list.filter((p) => p.isNew || p.badge === 'New');
    } else if (collectionTab === 'bestsellers') {
      list = list.filter((p) => p.isBestSeller || p.badge === 'Best Seller');
    } else if (collectionTab === 'sale') {
      list = list.filter((p) => p.discountPercent > 0);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.colors?.some((c) => c.name.toLowerCase().includes(q))
      );
    }

    list = list.filter((p) => p.price <= maxPrice);

    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes?.some((s) => selectedSizes.includes(s))
      );
    }

    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        selectedColors.some((label) => {
          const cf = COLOR_FILTERS.find((c) => c.label === label);
          return p.colors?.some((pc) =>
            cf?.match.some((kw) => pc.name.toLowerCase().includes(kw))
          );
        })
      );
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    else list.sort((a, b) => b.reviewCount - a.reviewCount);

    return list;
  }, [
    products,
    selectedCategory,
    collectionTab,
    searchQuery,
    maxPrice,
    selectedSizes,
    selectedColors,
    sortBy,
  ]);

  const FilterPanel = (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#161213] mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          {['All', ...CATEGORIES.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#6B1D2F] text-[#FBF9F6] font-medium'
                  : 'text-[#5C5355] hover:bg-[#F4EDE5] hover:text-[#161213]'
              }`}
            >
              <span>{cat}</span>
              <span className="text-xs opacity-75">
                {cat === 'All'
                  ? products.length
                  : products.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#161213]">
            Max Price
          </h3>
          <span className="text-sm font-semibold text-[#6B1D2F]">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={500}
          max={6000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#6B1D2F] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#8C7F82] mt-1">
          <span>₹500</span>
          <span>₹6,000+</span>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#161213] mb-3">
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#161213] bg-[#161213] text-[#FBF9F6]'
                    : 'border-[#D8C7B8] bg-white text-[#5C5355] hover:border-[#6B1D2F]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#161213] mb-3">
          Shade Palette
        </h3>
        <div className="space-y-2">
          {COLOR_FILTERS.map((c) => {
            const active = selectedColors.includes(c.label);
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => toggleColor(c.label)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                  active ? 'bg-[#F5DADF]/50 font-semibold text-[#161213]' : 'text-[#5C5355] hover:bg-[#F4EDE5]'
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="w-full rounded-full border border-[#D8C7B8] py-2.5 text-xs font-semibold uppercase tracking-widest text-[#5C5355] hover:border-[#161213] hover:text-[#161213] transition-colors cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      {/* Page Hero Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#F4EDE5] via-[#F5DADF]/45 to-[#F4EDE5] p-8 sm:p-10 mb-10 border border-[#E8DDD2]">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
          <Sparkles className="h-3.5 w-3.5" /> Arihant Hosiery Boutique
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#161213]">
          {selectedCategory === 'All' ? 'All Hosiery & Intimates' : selectedCategory}
        </h1>
        <p className="mt-2 text-sm text-[#5C5355] max-w-2xl">
          Browse our full collection of sheer Italian-knit tights, lace-top stockings, thermal
          legwear, cashmere socks, and mulberry silk loungewear.
        </p>

        {/* Quick Segment Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Pieces' },
            { id: 'new', label: 'New Arrivals' },
            { id: 'bestsellers', label: 'Best Sellers' },
            { id: 'sale', label: 'Seasonal Offers' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCollectionTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                collectionTab === tab.id
                  ? 'bg-[#161213] text-[#FBF9F6]'
                  : 'bg-[#FBF9F6] text-[#5C5355] border border-[#E8DDD2] hover:border-[#6B1D2F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-full border border-[#D8C7B8] bg-[#FBF9F6] px-4 py-2.5 text-xs font-semibold"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8C7F82]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in boutique..."
              className="h-11 w-full rounded-full border border-[#E8DDD2] bg-white pl-10 pr-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <span className="text-xs text-[#5C5355]">
            Showing <strong>{filteredProducts.length}</strong> pieces
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="h-10 rounded-full border border-[#E8DDD2] bg-white px-4 text-xs font-medium text-[#161213] focus:border-[#6B1D2F] focus:outline-none cursor-pointer"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Grid + Sidebar */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 rounded-3xl bg-[#F4EDE5]/55 p-6 border border-[#E8DDD2]">
            {FilterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-[#F4EDE5]/50 border border-[#E8DDD2] p-14 text-center">
              <h3 className="font-display text-2xl font-semibold">No pieces found</h3>
              <p className="mt-2 text-sm text-[#5C5355]">
                Try broadening your price range, sizes, or color filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-full bg-[#161213] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 z-[75] bg-black/50 backdrop-blur-sm lg:hidden flex justify-start"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-80 max-w-[85vw] overflow-y-auto bg-[#FBF9F6] p-6"
            >
              <div className="flex items-center justify-between border-b border-[#E8DDD2] pb-4 mb-5">
                <h2 className="font-display text-2xl font-semibold">Refine</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-full p-1.5 hover:bg-[#F4EDE5]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {FilterPanel}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
