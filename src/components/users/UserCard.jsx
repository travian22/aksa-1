import { Pencil, Trash2 } from 'lucide-react';
import { Badge } from '../ui';

export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              {user.name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {user.email}
            </p>
          </div>
        </div>
        <div className="flex gap-0.5">
          <button
            onClick={() => onEdit(user)}
            className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600
              dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors"
            aria-label="Edit user"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(user)}
            className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500
              dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
            aria-label="Delete user"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Badge>
          {user.role}
        </Badge>
        <Badge variant={user.status === 'Active' ? 'success' : 'warning'}>
          {user.status}
        </Badge>
      </div>
    </div>
  );
}
