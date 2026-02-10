import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Menu, X, Activity } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import UserDropdown from './UserDropdown';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/activity', label: 'Activity', icon: Activity },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <NavLink to="/dashboard" className="flex items-center gap-2 group">
            <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
              aksa<span className="text-primary-600 dark:text-primary-400">panel</span>
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors
                  ${
                    isActive
                      ? 'text-primary-700 bg-primary-50 dark:text-primary-300 dark:bg-primary-950/50'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <div className="hidden md:block">
              <UserDropdown />
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-md p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400
                dark:hover:bg-gray-800 md:hidden transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 dark:border-gray-800 md:hidden animate-fade-in-up">
          <div className="space-y-0.5 px-3 py-2">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors
                  ${
                    isActive
                      ? 'text-primary-700 bg-primary-50 dark:text-primary-300 dark:bg-primary-950/50'
                      : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </div>
          <div className="border-t border-gray-100 px-3 py-2 dark:border-gray-800">
            <UserDropdown />
          </div>
        </div>
      )}
    </nav>
  );
}
