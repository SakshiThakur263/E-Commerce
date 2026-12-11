import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Leaf, Heart, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-20"
    >
      {/* Hero */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
            <Sparkles className="h-3.5 w-3.5" /> Our Maison Story
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#161213] leading-[1.08]">
            Crafted for India. <br />
            <span className="italic font-normal text-[#6B1D2F]">Styled with Grace.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5C5355] leading-relaxed">
            Arihant Hosiery began with a simple promise: women&apos;s hosiery, innerwear, and
            nightwear should never make you choose between delicate elegance and all-day comfort.
            From ultra-sheer tights and satin nightdresses to Touch Feel™ invisible essentials,
            every piece is thoughtfully designed for modern Indian wardrobes.
          </p>
          <p className="text-sm sm:text-base text-[#5C5355] leading-relaxed">
            Every pair combines recycled high-tenacity Italian polyamide, plush roll-free
            waistbands, and skin-loving modal and mulberry silk—proving you never have to choose
            between fragility and resilience.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#161213] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] transition-colors"
          >
            Discover Our Pieces <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="/images/cat-stockings.jpg"
            alt="Arihant Hosiery Atelier"
            className="rounded-3xl aspect-[3/4] object-cover shadow-lg"
          />
          <img
            src="/images/cat-nightwear.jpg"
            alt="Arihant Hosiery Silk Nightwear"
            className="mt-8 rounded-3xl aspect-[3/4] object-cover shadow-lg"
          />
        </div>
      </div>

      {/* Craft Values */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: Leaf,
            title: 'OEKO-TEX® & Recycled Yarns',
            text: '78% of our polyamide yarns are spun from pre-consumer recycled nylon with zero harmful dyes.',
          },
          {
            icon: Heart,
            title: 'Inclusive Sizing & Comfort',
            text: 'Tested on real bodies from XS to XXL with contoured gussets and plush non-digging waistbands.',
          },
          {
            icon: Award,
            title: 'Tested for 10x Longevity',
            text: 'Dual-wrapped elastane cores resist ladders and snags, cutting hosiery wardrobe waste.',
          },
        ].map((v) => (
          <div
            key={v.title}
            className="rounded-3xl bg-[#F4EDE5]/75 p-8 border border-[#E8DDD2] space-y-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5DADF] text-[#6B1D2F]">
              <v.icon className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#161213]">{v.title}</h2>
            <p className="text-sm text-[#5C5355] leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
