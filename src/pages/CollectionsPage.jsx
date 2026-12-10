import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const COLLECTION_STORIES = [
  {
    name: 'Signature Sheer',
    subtitle: '15D – 30D Italian Matte Hosiery',
    description:
      'Weightless multifilament yarns engineered for an airbrushed second-skin veil with run-resistant resilience.',
    image: '/images/prod-sheer-tights.jpg',
    bg: 'from-[#F5DADF]/60 to-[#F4EDE5]',
  },
  {
    name: 'Evening Couture',
    subtitle: 'French Lace Stay-Ups & 22-Momme Silk',
    description:
      'Scalloped floral lace cuffs, back-seam silhouettes, and bias-cut Grade 6A mulberry silk crafted for candlelit poise.',
    image: '/images/cat-stockings.jpg',
    bg: 'from-[#6B1D2F]/15 to-[#F4EDE5]',
  },
  {
    name: 'Cashmere Lounge',
    subtitle: 'Grade-A Cashmere & Austrian Modal',
    description:
      'Breathable ribbed socks and laser-cut seamless intimates designed for quiet luxury mornings at home or on the move.',
    image: '/images/cat-socks.jpg',
    bg: 'from-[#E8DDD2] to-[#FBF9F6]',
  },
  {
    name: 'Thermal Sculpt',
    subtitle: 'Fleece-Lined & Seamless Compression',
    description:
      'Sub-zero translucent fleece illusion tights and 360-degree circular-knit studio leggings.',
    image: '/images/cat-thermal.jpg',
    bg: 'from-[#D8C7B8]/50 to-[#F4EDE5]',
  },
];

export default function CollectionsPage() {
  const { products } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16"
    >
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B1D2F]">
          The Atelier Capsules
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#161213]">
          Curated Collections
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5C5355]">
          Four distinct capsules bridging Parisian romance, Italian hosiery engineering, and
          cloud-soft everyday comfort.
        </p>
      </div>

      <div className="space-y-16">
        {COLLECTION_STORIES.map((col, idx) => {
          const colProducts = products.filter((p) => p.collection === col.name);
          return (
            <section key={col.name} className="space-y-8">
              <div
                className={`grid overflow-hidden rounded-3xl bg-gradient-to-br ${col.bg} border border-[#E8DDD2] lg:grid-cols-12`}
              >
                <div
                  className={`flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
                    {col.subtitle}
                  </span>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
                    {col.name}
                  </h2>
                  <p className="mt-3 text-sm text-[#5C5355] leading-relaxed max-w-md">
                    {col.description}
                  </p>
                  <div className="mt-6">
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 rounded-full bg-[#161213] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] transition-colors"
                    >
                      Explore Capsule <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="aspect-[16/10] lg:aspect-auto lg:h-80 lg:col-span-6">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {colProducts.length > 0 && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {colProducts.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
