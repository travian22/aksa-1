import { createContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const ActivityContext = createContext(null);

export function ActivityProvider({ children }) {
  const [logs, setLogs] = useLocalStorage('app_activity_logs', []);

  const addLog = useCallback(
    (action, detail = '') => {
      const entry = {
        id: Date.now(),
        action,
        detail,
        timestamp: new Date().toISOString(),
      };
      setLogs((prev) => [entry, ...prev].slice(0, 50)); // keep last 50
    },
    [setLogs]
  );

  const clearLogs = useCallback(() => setLogs([]), [setLogs]);

  return (
    <ActivityContext.Provider value={{ logs, addLog, clearLogs }}>
      {children}
    </ActivityContext.Provider>
  );
}
