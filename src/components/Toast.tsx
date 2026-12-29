import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { toast, ToastMessage } from '../utils/toast';

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const unsubscribe = toast.subscribe((updatedToasts) => {
      setToasts(updatedToasts);
    });
    return unsubscribe;
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-[100] flex flex-col gap-3 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="pointer-events-auto flex items-start gap-3 p-4 rounded-2xl shadow-2xl border backdrop-blur-xl text-sm font-sans"
            style={{
              backgroundColor:
                item.type === 'error'
                  ? 'rgba(239, 68, 68, 0.15)'
                  : item.type === 'success'
                  ? 'rgba(34, 197, 94, 0.15)'
                  : 'rgba(59, 130, 246, 0.15)',
              borderColor:
                item.type === 'error'
                  ? 'rgba(239, 68, 68, 0.35)'
                  : item.type === 'success'
                  ? 'rgba(34, 197, 94, 0.35)'
                  : 'rgba(59, 130, 246, 0.35)',
            }}
          >
            <div className="mt-0.5 shrink-0">
              {item.type === 'error' && <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" />}
              {item.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />}
              {item.type === 'info' && <Info className="w-5 h-5 text-blue-500 dark:text-blue-400" />}
            </div>
            
            <div className="flex-1 font-medium leading-snug text-zinc-900 dark:text-zinc-100">
              {item.message}
            </div>

            <button
              onClick={() => toast.dismiss(item.id)}
              className="shrink-0 p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
