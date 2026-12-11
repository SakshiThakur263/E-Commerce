import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors?.[0]?.name || '');
      setSelectedSize(quickViewProduct.sizes?.[1] || quickViewProduct.sizes?.[0] || 'M');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl bg-[#FBF9F6] shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F6]/90 text-[#161213] shadow hover:bg-[#161213] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Image */}
          <div className="aspect-[3/4] md:aspect-auto md:h-full bg-[#F4EDE5]">
            <img
              src={quickViewProduct.images?.[0]}
              alt={quickViewProduct.name}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B1D2F]">
                {quickViewProduct.category} · {quickViewProduct.denier}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#161213]">
                {quickViewProduct.name}
              </h3>

              <div className="mt-2 flex items-center gap-3">
                <span className="text-xl font-semibold text-[#161213]">
                  {formatPrice(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice > quickViewProduct.price && (
                  <span className="text-sm text-[#8C7F82] line-through">
                    {formatPrice(quickViewProduct.originalPrice)}
                  </span>
                )}
                <div className="ml-auto flex items-center gap-1 text-xs">
                  <Star className="h-3.5 w-3.5 fill-[#D9A7B2] text-[#D9A7B2]" />
                  <span className="font-semibold">{quickViewProduct.rating}</span>
                  <span className="text-[#8C7F82]">({quickViewProduct.reviewCount})</span>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#5C5355] leading-relaxed line-clamp-3">
                {quickViewProduct.description}
              </p>

              {/* Color selector */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[#5C5355]">
                  Shade: <span className="text-[#161213] font-semibold">{selectedColor}</span>
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  {quickViewProduct.colors?.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`h-6 w-6 rounded-full border transition-transform cursor-pointer ${
                        selectedColor === c.name
                          ? 'scale-110 ring-2 ring-offset-2 ring-[#6B1D2F]'
                          : 'border-black/20'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size selector */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[#5C5355]">Size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickViewProduct.sizes?.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-[44px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'border-[#161213] bg-[#161213] text-[#FBF9F6]'
                          : 'border-[#D8C7B8] bg-white text-[#161213] hover:border-[#6B1D2F]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, {
                      size: selectedSize,
                      color: selectedColor,
                    });
                    setQuickViewProduct(null);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#161213] py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    wishlisted
                      ? 'border-[#6B1D2F] bg-[#6B1D2F] text-white'
                      : 'border-[#D8C7B8] text-[#161213] hover:border-[#6B1D2F]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#6B1D2F] hover:underline"
              >
                View Full Product Details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
