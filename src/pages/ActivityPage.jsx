import { Clock, Trash2 } from 'lucide-react';
import { useActivity } from '../hooks/useActivity';
import { Card, Button } from '../components/ui';

function timeAgo(dateString) {
  const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const actionColors = {
  create: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
  update: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
  delete: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  login: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400',
  profile: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
  export: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400',
};

function getActionColor(action) {
  const key = Object.keys(actionColors).find((k) => action.toLowerCase().includes(k));
  return actionColors[key] || 'bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
}

export default function ActivityPage() {
  const { logs, clearLogs } = useActivity();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Activity
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            A log of recent actions in the system
          </p>
        </div>
        {logs.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearLogs} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
            <Trash2 size={15} />
            Clear
          </Button>
        )}
      </div>

      {logs.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 dark:border-gray-700 py-16 text-center">
          <Clock size={40} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">No activity yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Actions will show up here as you use the app.
          </p>
        </div>
      ) : (
        <Card>
          <Card.Body className="p-0">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 px-4 py-3 sm:px-5 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
                >
                  <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${getActionColor(log.action)}`}>
                    {log.action.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {log.action}
                    </p>
                    {log.detail && (
                      <p className="text-sm text-gray-400 dark:text-gray-500 truncate">
                        {log.detail}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs text-gray-400 dark:text-gray-500 mt-0.5 tabular-nums">
                    {timeAgo(log.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}
