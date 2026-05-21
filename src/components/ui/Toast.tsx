import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import type { ToastMessage } from '../../hooks/useBudgetApp';

type ToastProps = {
  toast: ToastMessage | null;
};

export const Toast = ({ toast }: ToastProps) => {
  const Icon = toast?.kind === 'error' ? XCircle : toast?.kind === 'info' ? Info : CheckCircle2;

  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          className="fixed bottom-24 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-full border border-app-line bg-app-elevated px-4 py-3 text-sm text-white shadow-soft md:bottom-6"
          initial={{ opacity: 0, y: 18, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 18, x: '-50%' }}
        >
          <div className="flex items-center gap-3">
            <Icon size={18} className={toast.kind === 'error' ? 'text-app-danger' : toast.kind === 'info' ? 'text-app-indigo' : 'text-app-success'} />
            <span>{toast.message}</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
