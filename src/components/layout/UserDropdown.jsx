import { useNavigate } from 'react-router-dom';
import { User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDropdown } from '../../hooks/useDropdown';

export default function UserDropdown() {
  const { user, logout } = useAuth();
  const { isOpen, toggle, close, ref } = useDropdown();
  const navigate = useNavigate();

  const handleProfile = () => {
    close();
    navigate('/profile');
  };

  const handleLogout = () => {
    close();
    logout();
    navigate('/login');
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={toggle}
        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm
          text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800/50 transition-colors"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-600 dark:bg-primary-500 shrink-0">
          <span className="text-xs font-semibold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </span>
        </div>
        <span className="hidden sm:inline font-medium">{user?.name}</span>
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-1.5 w-52 rounded-lg border
            border-gray-200 bg-white shadow-lg shadow-gray-200/50 dark:border-gray-700 dark:bg-gray-800
            dark:shadow-none animate-fade-in-up z-50"
        >
          <div className="px-3.5 py-2.5 border-b border-gray-100 dark:border-gray-700">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">@{user?.username}</p>
          </div>
          <div className="p-1">
            <button
              onClick={handleProfile}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700
                hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors"
            >
              <User size={15} />
              Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600
                hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
