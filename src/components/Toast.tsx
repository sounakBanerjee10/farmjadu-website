import { CheckCircle2 } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2">
      <div className="animate-fade-up flex items-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white shadow-2xl ring-1 ring-leaf-500/40">
        <CheckCircle2 className="h-4 w-4 text-leaf-400" />
        {toast}
      </div>
    </div>
  );
}
