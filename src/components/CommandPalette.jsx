import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  LayoutDashboard,
  Users,
  Activity,
  User,
  Sun,
  Moon,
  LogOut,
  FileDown,
  Plus,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

const PAGES = [
  { id: 'dashboard', label: 'Go to Dashboard', icon: LayoutDashboard, path: '/dashboard', group: 'Pages' },
  { id: 'users', label: 'Go to Users', icon: Users, path: '/users', group: 'Pages' },
  { id: 'activity', label: 'Go to Activity', icon: Activity, path: '/activity', group: 'Pages' },
  { id: 'profile', label: 'Go to Profile', icon: User, path: '/profile', group: 'Pages' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { setTheme } = useTheme();

  const actions = useMemo(() => [
    ...PAGES,
    { id: 'add-user', label: 'Add New User', icon: Plus, action: () => { navigate('/users'); setTimeout(() => document.querySelector('[data-add-user]')?.click(), 100); }, group: 'Actions' },
    { id: 'export', label: 'Export Users CSV', icon: FileDown, action: () => { navigate('/users'); setTimeout(() => document.querySelector('[data-export-csv]')?.click(), 100); }, group: 'Actions' },
    { id: 'theme-light', label: 'Switch to Light Mode', icon: Sun, action: () => setTheme('light'), group: 'Settings' },
    { id: 'theme-dark', label: 'Switch to Dark Mode', icon: Moon, action: () => setTheme('dark'), group: 'Settings' },
    { id: 'logout', label: 'Sign Out', icon: LogOut, action: () => { logout(); navigate('/login'); }, group: 'Settings' },
  ], [navigate, logout, setTheme]);

  const filtered = useMemo(() => {
    if (!query) return actions;
    const q = query.toLowerCase();
    return actions.filter((item) => item.label.toLowerCase().includes(q));
  }, [query, actions]);

  // Reset index when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Open/close with Ctrl+K
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Keyboard navigation inside palette
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    },
    [filtered, activeIndex]
  );

  // Scroll active item into view
  useEffect(() => {
    const el = listRef.current?.children[activeIndex];
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const executeItem = useCallback(
    (item) => {
      setOpen(false);
      if (item.path) {
        navigate(item.path);
      } else if (item.action) {
        item.action();
      }
    },
    [navigate]
  );

  if (!open) return null;

  // Group items
  const groups = {};
  filtered.forEach((item) => {
    if (!groups[item.group]) groups[item.group] = [];
    groups[item.group].push(item);
  });

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[20vh]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />

      {/* Palette */}
      <div className="relative z-10 w-full max-w-lg mx-4 rounded-lg border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900 overflow-hidden animate-fade-in-up">
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 px-4 py-3">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400
              focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5
            text-[10px] font-mono text-gray-400 dark:border-gray-700 dark:bg-gray-800">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-gray-400">
              No results found.
            </div>
          ) : (
            Object.entries(groups).map(([group, items]) => (
              <div key={group}>
                <p className="px-4 py-1.5 text-[10px] font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {group}
                </p>
                {items.map((item) => {
                  const globalIdx = filtered.indexOf(item);
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => executeItem(item)}
                      onMouseEnter={() => setActiveIndex(globalIdx)}
                      className={`flex w-full items-center gap-3 px-4 py-2 text-sm transition-colors
                        ${globalIdx === activeIndex
                          ? 'bg-primary-50 text-primary-700 dark:bg-primary-950/50 dark:text-primary-300'
                          : 'text-gray-700 dark:text-gray-300'}`}
                    >
                      <Icon size={16} className="shrink-0 opacity-60" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer hint */}
        <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-2 flex items-center gap-3 text-[10px] text-gray-400">
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono dark:border-gray-700 dark:bg-gray-800">↑↓</kbd>
            navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono dark:border-gray-700 dark:bg-gray-800">↵</kbd>
            select
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono dark:border-gray-700 dark:bg-gray-800">esc</kbd>
            close
          </span>
        </div>
      </div>
    </div>
  );
}
