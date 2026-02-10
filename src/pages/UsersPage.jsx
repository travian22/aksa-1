import { useState, useMemo, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Download } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../hooks/useToast';
import { useActivity } from '../hooks/useActivity';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { exportToCSV } from '../utils/exportCSV';
import MOCK_USERS from '../data/mockUsers';
import { Card, Button } from '../components/ui';
import UserTable from '../components/users/UserTable';
import UserCard from '../components/users/UserCard';
import UserFormModal from '../components/users/UserFormModal';
import DeleteConfirmModal from '../components/users/DeleteConfirmModal';
import Pagination from '../components/users/Pagination';
import { SkeletonTable, SkeletonCard } from '../components/ui/Skeleton';

const ITEMS_PER_PAGE = Pagination.ITEMS_PER_PAGE;

export default function UsersPage() {
  const [users, setUsers] = useLocalStorage('app_users', MOCK_USERS);
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();
  const { addLog } = useActivity();

  // Simulated loading state
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Read from URL
  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const urlQuery = searchParams.get('q') || '';

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Sorting state
  const [sortConfig, setSortConfig] = useState({ field: null, direction: 'asc' });

  // Sync search input to URL query on mount / URL change
  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  // Update URL params
  const updateParams = useCallback(
    (updates) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === undefined || value === '' || (value === '1' && key === 'page')) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        });
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  // Search handler
  const handleSearch = useCallback(
    (value) => {
      setSearchInput(value);
      updateParams({ q: value, page: '1' });
    },
    [updateParams]
  );

  // Sorting handler
  const handleSort = useCallback((field) => {
    setSortConfig((prev) => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  // Filtered + sorted users
  const filteredUsers = useMemo(() => {
    let result = users;

    // Filter
    if (urlQuery) {
      const q = urlQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortConfig.field) {
      result = [...result].sort((a, b) => {
        const aVal = (a[sortConfig.field] || '').toLowerCase();
        const bVal = (b[sortConfig.field] || '').toLowerCase();
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [users, urlQuery, sortConfig]);

  // Paginated users
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const currentPage = Math.min(Math.max(1, urlPage), Math.max(1, totalPages));

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredUsers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredUsers, currentPage]);

  const handlePageChange = useCallback(
    (page) => {
      updateParams({ page: String(page) });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateParams]
  );

  // CRUD handlers with toast + activity log
  const handleAddUser = useCallback(
    (formData) => {
      const newUser = {
        ...formData,
        id: Math.max(0, ...users.map((u) => u.id)) + 1,
      };
      setUsers((prev) => [newUser, ...prev]);
      toast.success('User Created', `${formData.name} has been added.`);
      addLog('Created user', formData.name);
    },
    [users, setUsers, toast, addLog]
  );

  const handleEditUser = useCallback(
    (formData) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u))
      );
      toast.info('User Updated', `${formData.name} has been updated.`);
      addLog('Updated user', formData.name);
      setEditingUser(null);
    },
    [editingUser, setUsers, toast, addLog]
  );

  const handleDeleteUser = useCallback(() => {
    const name = deletingUser?.name;
    setUsers((prev) => prev.filter((u) => u.id !== deletingUser.id));
    toast.error('User Deleted', `${name} has been removed.`);
    addLog('Deleted user', name);
    setDeletingUser(null);
  }, [deletingUser, setUsers, toast, addLog]);

  // Export CSV
  const handleExport = useCallback(() => {
    exportToCSV(
      filteredUsers.map(({ id, name, email, role, status }) => ({ id, name, email, role, status })),
      'users-export.csv'
    );
    toast.success('Exported', `${filteredUsers.length} users exported to CSV.`);
    addLog('Exported users to CSV', `${filteredUsers.length} records`);
  }, [filteredUsers, toast, addLog]);

  // Keyboard shortcuts
  useKeyboardShortcuts([
    { key: 'e', ctrl: true, handler: handleExport, description: 'Export CSV' },
    { key: '/', handler: () => document.querySelector('[data-search-input]')?.focus(), description: 'Focus search' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Users
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'} total
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleExport} title="Export CSV (Ctrl+E)">
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus size={16} />
            Add User
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          data-search-input
          type="text"
          placeholder="Search users..."
          value={searchInput}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm
            text-gray-900 placeholder-gray-400 transition-colors
            focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500
            dark:focus:ring-primary-500/20 dark:focus:border-primary-500"
        />
      </div>

      {/* Loading skeleton */}
      {loading ? (
        <>
          <div className="hidden md:block">
            <Card>
              <Card.Body className="p-0">
                <SkeletonTable rows={5} cols={5} />
              </Card.Body>
            </Card>
          </div>
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <Card>
              <Card.Body className="p-0">
                <UserTable
                  users={paginatedUsers}
                  onEdit={setEditingUser}
                  onDelete={setDeletingUser}
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
              </Card.Body>
            </Card>
          </div>

          {/* Mobile Card View */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {paginatedUsers.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
                No users found.
              </div>
            ) : (
              paginatedUsers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onEdit={setEditingUser}
                  onDelete={setDeletingUser}
                />
              ))
            )}
          </div>
        </>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalItems={filteredUsers.length}
        onPageChange={handlePageChange}
      />

      {/* Add Modal */}
      <UserFormModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddUser}
      />

      {/* Edit Modal */}
      <UserFormModal
        isOpen={!!editingUser}
        onClose={() => setEditingUser(null)}
        onSubmit={handleEditUser}
        initialData={editingUser}
      />

      {/* Delete Confirm */}
      <DeleteConfirmModal
        isOpen={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleDeleteUser}
        userName={deletingUser?.name}
      />
    </div>
  );
}
