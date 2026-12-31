import { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ShowreelModal({ isOpen, onClose, title, subtitle, videoUrl }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Deviser Visuals Showreel'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-void-950/95 p-4 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-6xl overflow-hidden border hairline-border bg-void-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b hairline-border px-5 py-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-titanium-400">
                  {subtitle || '2026 Studio Reel'}
                </p>
                <h2 className="font-display text-base font-semibold text-silver-50">
                  {title || 'DEVISER VISUALS — Director & Editorial Showreel'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="p-2 text-silver-400 hover:bg-void-800 hover:text-silver-50 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <video
                src={
                  videoUrl ||
                  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
                }
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
