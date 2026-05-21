import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Zap } from 'lucide-react';
import { useTranslation } from '../../hooks/useBudgetApp';
import { Button } from '../ui/Button';
import { AddExpenseForm } from './AddExpenseForm';

type QuickAddExpenseModalProps = {
  open: boolean;
  onClose: () => void;
};

export const QuickAddExpenseModal = ({ open, onClose }: QuickAddExpenseModalProps) => {
  const { t } = useTranslation();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/72 p-0 backdrop-blur-md md:items-center md:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="max-h-[92vh] w-full overflow-y-auto rounded-t-[22px] border border-app-line bg-app-bg p-4 shadow-soft md:max-w-2xl md:rounded-2xl md:p-5"
            initial={{ y: 32, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 32, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center justify-between gap-3 border-b border-app-line bg-app-bg/95 px-4 pb-4 backdrop-blur md:-mx-5 md:px-5">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-app-indigo/25 bg-app-indigoSoft p-2 text-app-indigo">
                  <Zap size={17} />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-white">{t('quickAdd.title')}</h2>
                  <p className="text-xs text-app-muted">{t('quickAdd.subtitle')}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose} aria-label={t('common.close')}>
                <X size={18} />
              </Button>
            </div>
            <AddExpenseForm compact onDone={onClose} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
