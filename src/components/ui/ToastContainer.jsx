import { X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const iconMap = {
  success: { icon: CheckCircle, color: 'text-emerald-500' },
  error: { icon: XCircle, color: 'text-red-500' },
  warning: { icon: AlertTriangle, color: 'text-amber-500' },
  info: { icon: Info, color: 'text-blue-500' },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)]">
      {toasts.map((toast) => {
        const { icon: Icon, color } = iconMap[toast.type] || iconMap.info;
        return (
          <div
            key={toast.id}
            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-3.5 shadow-lg
              dark:border-gray-700 dark:bg-gray-900 animate-slide-in"
            role="alert"
          >
            <Icon size={18} className={`mt-0.5 shrink-0 ${color}`} />
            <div className="flex-1 min-w-0">
              {toast.title && (
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {toast.title}
                </p>
              )}
              {toast.message && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 rounded-md p-0.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
