import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastNotification() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-[90] flex items-center gap-3 rounded-full bg-[#161213] px-5 py-3 text-sm font-medium text-[#FBF9F6] shadow-2xl border border-white/10"
        >
          <CheckCircle2 className="h-4 w-4 text-[#F5DADF] shrink-0" />
          <span>{toast.message}</span>
          <Sparkles className="h-3.5 w-3.5 text-[#D9A7B2]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
