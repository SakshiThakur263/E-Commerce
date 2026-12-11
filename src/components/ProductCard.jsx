import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0] || 'M');
  const [hovered, setHovered] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] || primaryImage;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col"
    >
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F4EDE5] border border-[#E8DDD2]/70">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={hovered && secondaryImage ? secondaryImage : primaryImage}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top Left Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5 pointer-events-none">
          {product.badge && (
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
                product.badge === 'Sale'
                  ? 'bg-[#6B1D2F] text-[#FBF9F6]'
                  : product.badge === 'New'
                  ? 'bg-[#F5DADF]/95 text-[#161213]'
                  : 'bg-[#161213]/85 text-[#FBF9F6]'
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="inline-flex items-center rounded-full bg-[#FBF9F6]/90 px-2.5 py-0.5 text-[10px] font-medium text-[#6B1D2F]">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Top Right Action Buttons (Wishlist + Quick View) */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 shadow-sm cursor-pointer ${
              wishlisted
                ? 'bg-[#6B1D2F] text-[#FBF9F6]'
                : 'bg-[#FBF9F6]/85 text-[#161213] hover:bg-[#F5DADF]'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Quick view product"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F6]/85 text-[#161213] backdrop-blur-md transition-all duration-300 hover:bg-[#161213] hover:text-[#FBF9F6] shadow-sm md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Hover Quick Add Bar */}
        <div className="absolute inset-x-3 bottom-3 transition-all duration-300 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0">
          <div className="rounded-xl bg-[#FBF9F6]/92 backdrop-blur-md p-2.5 shadow-lg border border-[#E8DDD2]">
            {/* Size quick pills */}
            <div className="mb-2 flex items-center justify-between gap-1">
              <span className="text-[10px] uppercase tracking-wider text-[#5C5355] font-medium">
                Size:
              </span>
              <div className="flex flex-wrap gap-1">
                {product.sizes?.slice(0, 4).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedSize(sz);
                    }}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#161213] text-[#FBF9F6]'
                        : 'bg-[#F4EDE5] text-[#5C5355] hover:bg-[#E8DDD2]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart(product, { size: selectedSize, color: selectedColor })
              }
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#161213] py-2 text-xs font-medium tracking-wide text-[#FBF9F6] transition-colors hover:bg-[#6B1D2F] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Bag — {formatPrice(product.price)}
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-col gap-1.5 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="text-sm font-medium text-[#161213] hover:text-[#6B1D2F] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#161213]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#8C7F82] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-[#5C5355]">
            <Star className="h-3.5 w-3.5 fill-[#D9A7B2] text-[#D9A7B2]" />
            <span className="font-medium text-[#161213]">{product.rating}</span>
            <span className="text-[11px] text-[#8C7F82]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Color Swatches */}
        <div className="mt-1 flex items-center gap-1.5">
          {product.colors?.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => setSelectedColor(color.name)}
              title={color.name}
              aria-label={`Select color ${color.name}`}
              className={`h-4 w-4 rounded-full border transition-transform cursor-pointer ${
                selectedColor === color.name
                  ? 'scale-110 ring-1 ring-offset-2 ring-[#6B1D2F] border-[#161213]/30'
                  : 'border-[#161213]/20 hover:scale-105'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <span className="ml-1 text-[11px] text-[#8C7F82] truncate">
            {selectedColor}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
