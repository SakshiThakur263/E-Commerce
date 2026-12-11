import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Feather,
  HeartHandshake,
  Truck,
  RotateCcw,
  Gem,
  Star,
  Instagram,
  Check,
} from 'lucide-react';
import { CATEGORIES, TESTIMONIALS } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const WHY_CHOOSE_US = [
  {
    icon: Gem,
    title: 'Premium Quality',
    desc: 'Knitted in heritage Italian ateliers with ultra-fine multifilament yarns.',
  },
  {
    icon: Feather,
    title: 'Skin-Friendly Fabric',
    desc: 'OEKO-TEX® certified modal, cashmere, and breathable cotton gussets.',
  },
  {
    icon: HeartHandshake,
    title: 'Comfortable Fit',
    desc: 'Roll-free plush waistbands engineered to hug gently without pinching.',
  },
  {
    icon: Sparkles,
    title: 'Affordable Luxury',
    desc: 'Boutique couture craftsmanship offered directly without luxury markups.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Complimentary express courier delivery across India on all orders above ₹1,499.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    desc: 'Effortless 30-day complimentary returns and size exchanges.',
  },
];

const SOCIAL_GALLERY = [
  {
    img: '/images/cat-socks.jpg',
    caption: 'Morning Silk & Cashmere Rituals',
    tag: 'Cashmere Socks',
    link: '/shop?category=Women%27s+Socks',
  },
  {
    img: '/images/cat-tights.jpg',
    caption: 'Left Bank Strolls in 20D Sheer',
    tag: 'Sheer Tights',
    link: '/shop?category=Tights',
  },
  {
    img: '/images/cat-thermal.jpg',
    caption: 'Winter Warmth Without Bulk',
    tag: 'Thermal Wear',
    link: '/shop?category=Thermal+Wear',
  },
  {
    img: '/images/cat-fashion-hosiery.jpg',
    caption: 'Micro-Dot Evening Poise',
    tag: 'Fashion Hosiery',
    link: '/shop?category=Fashion+Hosiery',
  },
  {
    img: '/images/cat-innerwear.jpg',
    caption: 'Weightless Blush Modal',
    tag: 'Seamless Innerwear',
    link: '/shop?category=Innerwear',
  },
  {
    img: '/images/cat-nightwear.jpg',
    caption: '22-Momme Mulberry Glow',
    tag: 'Silk Nightwear',
    link: '/shop?category=Nightwear',
  },
];

export default function HomePage() {
  const { products, showToast } = useStore();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  const [bestSellerStart, setBestSellerStart] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const newArrivals = [...products]
    .filter((p) => p.isNew)
    .sort((a, b) => (b.id > 'p-12' ? 1 : 0) - (a.id > 'p-12' ? 1 : 0))
    .slice(0, 8);
  const bestSellers = products.filter((p) => p.isBestSeller);

  const visibleBestSellers = [];
  for (let i = 0; i < Math.min(4, bestSellers.length); i++) {
    visibleBestSellers.push(bestSellers[(bestSellerStart + i) % bestSellers.length]);
  }

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    showToast('Welcome to the Club! Code ARIHANT15 unlocked.');
    setNewsletterEmail('');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden"
    >
      {/* C. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-[78vh] lg:min-h-[calc(100vh-116px)] flex items-center bg-[#1C1617] text-[#FBF9F6] overflow-hidden"
      >
        <motion.div style={{ y: heroImageY }} className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="Arihant Hosiery Luxury Women's Hosiery Campaign"
            className="h-full w-full object-cover object-[76%_top] sm:object-[right_top]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#161213]/85 via-[#161213]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161213]/55 via-transparent to-transparent" />
        </motion.div>

        {/* Floating Decorative Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:flex absolute right-8 bottom-10 flex-col items-end text-right pointer-events-none"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#F5DADF]/90 font-medium">
            SHEER · SOFT · CONFIDENT
          </span>
          <span className="mt-2 h-12 w-[1px] bg-gradient-to-b from-[#F5DADF]/70 to-transparent" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.35, 0.22] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-[#F5DADF]/20 blur-3xl"
        />

        {/* Hero Copy */}
        <motion.div
          style={{ opacity: heroTextOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
        >
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5DADF]/30 bg-white/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5DADF] backdrop-blur-md"
            >
              <Sparkles className="h-3 w-3" /> Autumn / Winter 2026 Collection
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight"
            >
              Comfort Meets <br />
              <span className="italic font-normal text-[#F5DADF]">Confidence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-5 text-base sm:text-lg text-[#E8DDD2] leading-relaxed max-w-md font-light"
            >
              Ultra-sheer Italian-knit tights, French lace stockings, and cashmere legwear crafted
              to move effortlessly with every silhouette.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FBF9F6] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#161213] shadow-lg transition-all hover:bg-[#F5DADF] hover:scale-[1.02]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-full border border-[#FBF9F6]/40 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF9F6] backdrop-blur-md transition-all hover:border-[#F5DADF] hover:bg-white/15"
              >
                Explore Collection
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Trust Feature Strip */}
      <section className="border-b border-[#E8DDD2] bg-[#FBF9F6]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Truck, title: 'Free Shipping', sub: 'On orders over ₹1,499' },
            { icon: RotateCcw, title: 'Easy Returns', sub: 'Within 30 days' },
            { icon: Gem, title: 'Italian Craftsmanship', sub: 'Run-resistant luxury yarns' },
            { icon: ShieldCheck, title: 'Secure Payments', sub: '100% protected checkout' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4EDE5] text-[#6B1D2F]">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#161213]">{item.title}</p>
                <p className="text-[11px] sm:text-xs text-[#5C5355]">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* D. SHOP BY CATEGORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
              Shop by Category
            </h2>
            <p className="mt-1.5 text-sm text-[#5C5355]">
              Find your perfect weave, denier, and silhouette for every occasion.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B1D2F] hover:text-[#161213] transition-colors"
          >
            View All Categories <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group block overflow-hidden rounded-2xl bg-[#F4EDE5] border border-[#E8DDD2]/70 transition-all hover:shadow-xl hover:border-[#D9A7B2]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161213]/65 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />
                  <div className="absolute inset-x-4 bottom-4 text-[#FBF9F6]">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold">
                      {cat.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#F5DADF] line-clamp-1">
                      {cat.tagline}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-white group-hover:text-[#F5DADF] transition-colors">
                      Shop Now <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* E. NEW ARRIVALS */}
      <section className="bg-[#F4EDE5]/65 border-y border-[#E8DDD2]/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
                Just Landed
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
                New Arrivals
              </h2>
              <p className="mt-1.5 text-sm text-[#5C5355]">
                Fresh from our Italian and French hosiery ateliers.
              </p>
            </div>
            <Link
              to="/shop?filter=new"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#161213] hover:text-[#6B1D2F] transition-colors"
            >
              Shop New In <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* G. PROMOTIONAL BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative grid overflow-hidden rounded-3xl bg-[#161213] text-[#FBF9F6] lg:grid-cols-12 shadow-2xl"
        >
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5DADF]">
              Second-Skin Innovation
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold leading-[1.08]">
              Everyday Comfort. <br />
              <span className="italic font-normal text-[#F5DADF]">Everyday Confidence.</span>
            </h2>
            <p className="mt-4 text-sm text-[#C8BFC1] leading-relaxed">
              Spun with high-tenacity recycled polyamide and 4-way recovery elastane for a
              luminous matte veil that resists snags, breathes naturally, and moves with you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/shop?category=Tights"
                className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F6] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#161213] hover:bg-[#F5DADF] transition-colors"
              >
                Shop Signature Sheer <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-7">
            <img
              src="/images/promo-banner.jpg"
              alt="Ultra-fine burgundy and blush microfiber hosiery weave"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#161213] via-[#161213]/30 to-transparent lg:via-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap justify-around gap-3 rounded-2xl bg-[#161213]/70 backdrop-blur-md p-4 border border-white/10">
              {[
                { label: 'Breathable Weave', icon: Feather },
                { label: '4-Way Recovery Stretch', icon: Sparkles },
                { label: 'Snag-Resistant Finish', icon: ShieldCheck },
              ].map((feat) => (
                <div key={feat.label} className="flex items-center gap-2 text-xs text-[#F5DADF]">
                  <feat.icon className="h-4 w-4" />
                  <span className="font-medium text-[#FBF9F6]">{feat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* F. BEST SELLERS CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
              Most Loved Icons
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
              Best Sellers
            </h2>
            <p className="mt-1.5 text-sm text-[#5C5355]">
              Our highest-rated pieces loved by women in 40+ countries.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setBestSellerStart(
                  (prev) => (prev - 1 + bestSellers.length) % bestSellers.length
                )
              }
              aria-label="Previous best sellers"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C7B8] text-[#161213] hover:bg-[#161213] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setBestSellerStart((prev) => (prev + 1) % bestSellers.length)
              }
              aria-label="Next best sellers"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C7B8] text-[#161213] hover:bg-[#161213] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={bestSellerStart}
            initial={{ opacity: 0.5, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0.5, x: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleBestSellers.map((product, idx) => (
              <ProductCard key={`${product.id}-${bestSellerStart}`} product={product} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* H. WHY CHOOSE US + BRAND STORY COLLAGE */}
      <section className="bg-[#F4EDE5]/70 border-y border-[#E8DDD2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Collage */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl aspect-[3/4] bg-[#E8DDD2]"
              >
                <img
                  src="/images/cat-stockings.jpg"
                  alt="Lace-top stockings by Arihant Hosiery"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 }}
                className="mt-8 overflow-hidden rounded-2xl aspect-[3/4] bg-[#E8DDD2]"
              >
                <img
                  src="/images/cat-leggings.jpg"
                  alt="Sculpting burgundy seamless hosiery"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            {/* 6 Pillars */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
                  The Arihant Hosiery Standard
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
                  Why Women Choose Us
                </h2>
                <p className="mt-2 text-sm text-[#5C5355] leading-relaxed">
                  More than hosiery—every stitch is tested for softness, longevity, and zero-pinch
                  confidence from sunrise commutes to candlelit evenings.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-2xl bg-[#FBF9F6] p-4 border border-[#E8DDD2] hover:border-[#D9A7B2] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5DADF]/50 text-[#6B1D2F]">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-sans text-sm font-semibold text-[#161213]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-[#5C5355] leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. CUSTOMER REVIEWS CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
            Real Women · Real Stories
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
            Loved by Our Community
          </h2>
        </div>

        <div className="relative mx-auto max-w-4xl rounded-3xl bg-[#F4EDE5]/70 border border-[#E8DDD2] p-8 sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={TESTIMONIALS[reviewIndex].id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <img
                src={TESTIMONIALS[reviewIndex].avatar}
                alt={TESTIMONIALS[reviewIndex].name}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover border-4 border-[#FBF9F6] shadow-md shrink-0"
              />
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-1 text-[#6B1D2F] mb-3">
                  {[...Array(TESTIMONIALS[reviewIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D9A7B2] text-[#D9A7B2]" />
                  ))}
                </div>
                <blockquote className="font-display text-xl sm:text-2xl italic text-[#161213] leading-snug">
                  &ldquo;{TESTIMONIALS[reviewIndex].quote}&rdquo;
                </blockquote>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-[#161213]">
                    {TESTIMONIALS[reviewIndex].name}{' '}
                    <span className="font-normal text-[#5C5355]">
                      · {TESTIMONIALS[reviewIndex].location}
                    </span>
                  </p>
                  <p className="text-xs text-[#6B1D2F] mt-0.5">
                    Verified Buyer — {TESTIMONIALS[reviewIndex].product}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-[#E8DDD2] pt-5">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setReviewIndex(idx)}
                  aria-label={`View review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    reviewIndex === idx ? 'w-7 bg-[#6B1D2F]' : 'w-2 bg-[#D8C7B8]'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewIndex(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C7B8] hover:bg-[#161213] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setReviewIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C7B8] hover:bg-[#161213] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* J. INSTAGRAM / SOCIAL GALLERY */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
              <Instagram className="h-3.5 w-3.5" /> @arihanthosiery
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
              Styled by You
            </h2>
          </div>
          <Link
            to="/collections"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B1D2F] hover:underline"
          >
            Explore Lookbook →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {SOCIAL_GALLERY.map((item, idx) => (
            <motion.div
              key={item.caption}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                to={item.link}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-[#F4EDE5]"
              >
                <img
                  src={item.img}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#161213]/80 via-[#161213]/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[10px] uppercase tracking-wider text-[#F5DADF]">
                    {item.tag}
                  </span>
                  <p className="text-xs font-medium text-white">{item.caption}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* K. NEWSLETTER SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F5DADF]/65 via-[#F4EDE5] to-[#E8DDD2] px-6 py-14 sm:px-12 sm:py-16 text-center border border-[#D9A7B2]/40">
          <div className="mx-auto max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B1D2F]">
              Private Atelier Invitation
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#161213]">
              Enjoy 15% Off Your First Order
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C5355]">
              Join the Arihant Hosiery Club for early access to limited lace drops, seasonal lookbooks,
              and member-only privileges.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#6B1D2F] px-6 py-3 text-sm font-medium text-[#FBF9F6]"
              >
                <Check className="h-4 w-4 text-[#F5DADF]" />
                You&apos;re on the list! Use code <strong className="tracking-wider">ARIHANT15</strong> at checkout.
              </motion.div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-7 mx-auto flex max-w-md flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-12 flex-1 rounded-full border border-[#D8C7B8] bg-[#FBF9F6] px-5 text-sm text-[#161213] placeholder:text-[#8C7F82] focus:border-[#6B1D2F] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 rounded-full bg-[#161213] px-7 text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] transition-colors hover:bg-[#6B1D2F] cursor-pointer"
                >
                  Unlock 15% Off
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
