import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query)}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#FBF9F6] p-6 shadow-2xl border border-[#E8DDD2]"
          >
            <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[#E8DDD2] pb-4">
              <Search className="h-5 w-5 text-[#6B1D2F]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sheer tights, cashmere socks, silk slips, burgundy..."
                className="w-full bg-transparent text-base text-[#161213] placeholder:text-[#8C7F82] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="rounded-full p-1.5 text-[#5C5355] hover:bg-[#F4EDE5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C7F82] mb-3">
                {query.trim() ? 'Matching Essentials' : 'Trending Searches'}
              </p>

              {matches.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#5C5355]">
                  No pieces matched &ldquo;{query}&rdquo;. Try searching &ldquo;tights&rdquo;, &ldquo;lace&rdquo;, or &ldquo;thermal&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matches.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-3 rounded-2xl p-2 hover:bg-[#F4EDE5] transition-colors"
                    >
                      <img
                        src={p.images?.[0]}
                        alt={p.name}
                        className="h-16 w-14 rounded-xl object-cover bg-[#F4EDE5]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#161213] truncate">{p.name}</p>
                        <p className="text-xs text-[#5C5355]">{p.category}</p>
                        <p className="text-xs font-semibold text-[#6B1D2F] mt-0.5">
                          {formatPrice(p.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {query.trim() && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#161213] py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                >
                  View All Results <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
