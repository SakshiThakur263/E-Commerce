import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { products, wishlist } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
          Saved Favorites
        </p>
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-[#161213]">
          Your Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-3xl bg-[#F4EDE5]/60 border border-[#E8DDD2] py-20 px-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5DADF]/60 text-[#6B1D2F]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold">Nothing saved yet</h2>
          <p className="mt-2 text-sm text-[#5C5355] max-w-md mx-auto">
            Tap the heart icon on any tights, stockings, or silk intimates to keep them here.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#161213] px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] transition-colors"
          >
            Explore Boutique <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
