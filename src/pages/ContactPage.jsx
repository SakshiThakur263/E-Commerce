import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', topic: 'Sizing & Fit Advice', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Message received! Our concierge replies within 24 hours.');
    setForm({ name: '', email: '', topic: 'Sizing & Fit Advice', message: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
          Client Concierge
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#161213]">
          We&apos;re Here to Help
        </h1>
        <p className="mt-3 text-sm text-[#5C5355]">
          Need personal denier guidance, gift wrapping assistance, or order support? Reach our
          atelier concierge anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          {[
            {
              icon: Mail,
              title: 'Concierge Email',
              detail: 'concierge@arihanthosiery.in',
              sub: 'Replies within 4–12 business hours',
            },
            {
              icon: Phone,
              title: 'Private Styling Line',
              detail: '+91 22 4890 1940',
              sub: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
            },
            {
              icon: MapPin,
              title: 'Mumbai Flagship Atelier',
              detail: 'Kala Ghoda, Fort, Mumbai 400001',
              sub: 'By private appointment',
            },
            {
              icon: Clock,
              title: 'Returns & Exchanges',
              detail: 'Complimentary 30-Day Returns',
              sub: 'Unopened or try-on fit guaranteed',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl bg-[#F4EDE5]/70 p-5 border border-[#E8DDD2]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5DADF] text-[#6B1D2F]">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#161213]">{item.title}</h3>
                <p className="text-sm font-medium text-[#6B1D2F] mt-0.5">{item.detail}</p>
                <p className="text-xs text-[#5C5355] mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white p-8 border border-[#E8DDD2] shadow-sm">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5DADF] text-[#6B1D2F]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="font-display text-3xl font-semibold">Thank You</h2>
                <p className="text-sm text-[#5C5355] max-w-md mx-auto">
                  Your note has reached our Arihant Hosiery Client Care team. We look forward to assisting you
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-full border border-[#161213] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#161213]">
                  Send Us a Note
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ananya Sharma"
                      className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ananya@example.in"
                      className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1.5">Topic</label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm bg-white focus:border-[#6B1D2F] focus:outline-none"
                  >
                    <option>Sizing &amp; Fit Advice</option>
                    <option>Order Status &amp; Shipping</option>
                    <option>Returns &amp; Exchanges</option>
                    <option>Wholesale &amp; Press Inquiries</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How may we assist you today?"
                    className="w-full rounded-xl border border-[#D8C7B8] p-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#161213] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
