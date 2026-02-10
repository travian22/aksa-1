import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Activity,
  PanelLeftClose,
  PanelLeft,
  X,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import UserDropdown from './UserDropdown';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/activity', label: 'Activity', icon: Activity },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950
          transition-all duration-200 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
          ${collapsed ? 'w-[68px]' : 'w-60'}`}
      >
        {/* Header */}
        <div className={`flex h-14 items-center border-b border-gray-100 dark:border-gray-800 shrink-0
          ${collapsed ? 'justify-center px-2' : 'justify-between px-4'}`}>
          {!collapsed && (
            <span className="text-base font-bold text-gray-900 dark:text-white tracking-tight">
              aksa<span className="text-primary-600 dark:text-primary-400">panel</span>
            </span>
          )}
          {collapsed && (
            <span className="text-base font-bold text-primary-600 dark:text-primary-400">A</span>
          )}

          {/* Mobile close */}
          <button
            onClick={onMobileClose}
            className="rounded-md p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
          >
            <X size={18} />
          </button>

          {/* Desktop collapse toggle */}
          <button
            onClick={onToggle}
            className={`hidden lg:flex rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600
              dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors
              ${collapsed ? '!hidden' : ''}`}
          >
            <PanelLeftClose size={16} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {collapsed && (
            <button
              onClick={onToggle}
              className="hidden lg:flex w-full items-center justify-center rounded-md p-2 mb-2 text-gray-400 hover:bg-gray-100
                dark:hover:bg-gray-800 transition-colors"
              title="Expand sidebar"
            >
              <PanelLeft size={18} />
            </button>
          )}
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onMobileClose}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center rounded-md transition-colors
                ${collapsed ? 'justify-center p-2.5' : 'gap-2.5 px-3 py-2'}
                ${
                  isActive
                    ? 'text-primary-700 bg-primary-50 dark:text-primary-300 dark:bg-primary-950/50 font-medium'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50'
                }`
              }
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="text-sm">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className={`shrink-0 border-t border-gray-100 dark:border-gray-800
          ${collapsed ? 'px-2 py-2 flex flex-col items-center gap-1' : 'px-3 py-3 space-y-1'}`}>
          <div className={collapsed ? '' : 'flex items-center justify-between'}>
            <ThemeToggle />
          </div>
          <UserDropdown collapsed={collapsed} />
        </div>
      </aside>
    </>
  );
}
