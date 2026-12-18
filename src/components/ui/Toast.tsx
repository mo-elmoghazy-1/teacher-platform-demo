import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import { cn } from './cn';

type ToastTone = 'ok' | 'bad' | 'info';
interface ToastItem { id: number; tone: ToastTone; text: string }

const ToastContext = createContext<(text: string, tone?: ToastTone) => void>(() => {});

/** Short messages at the bottom of the screen that disappear after 4 seconds. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const show = useCallback((text: string, tone: ToastTone = 'info') => {
    const id = Date.now() + Math.random();
    setItems((list) => [...list, { id, tone, text }]);
    setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 4000);
  }, []);

  const icons = { ok: CircleCheck, bad: CircleAlert, info: Info };

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4">
        {items.map((t) => {
          const Icon = icons[t.tone];
          return (
            <div key={t.id} className="pointer-events-auto flex max-w-sm items-center gap-2 rounded-ui bg-night px-4 py-3 text-sm text-white shadow-lg">
              <Icon className={cn('size-5 shrink-0', t.tone === 'ok' && 'text-green-300', t.tone === 'bad' && 'text-red-300')} aria-hidden />
              {t.text}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
