import { Pencil, Trash2, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

function SortHeader({ label, field, sortConfig, onSort }) {
  const isActive = sortConfig.field === field;
  const Icon = isActive
    ? sortConfig.direction === 'asc' ? ArrowUp : ArrowDown
    : ArrowUpDown;

  return (
    <button
      onClick={() => onSort(field)}
      className="flex items-center gap-1 font-medium text-gray-500 dark:text-gray-400
        hover:text-gray-700 dark:hover:text-gray-200 transition-colors group"
    >
      {label}
      <Icon size={14} className={isActive ? 'text-primary-500' : 'opacity-0 group-hover:opacity-50'} />
    </button>
  );
}

export default function UserTable({ users, onEdit, onDelete, sortConfig, onSort }) {
  if (users.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
        No users found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-100 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-800/30">
          <tr>
            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">#</th>
            <th className="px-4 py-3">
              <SortHeader label="Name" field="name" sortConfig={sortConfig} onSort={onSort} />
            </th>
            <th className="px-4 py-3">
              <SortHeader label="Email" field="email" sortConfig={sortConfig} onSort={onSort} />
            </th>
            <th className="px-4 py-3">
              <SortHeader label="Role" field="role" sortConfig={sortConfig} onSort={onSort} />
            </th>
            <th className="px-4 py-3">
              <SortHeader label="Status" field="status" sortConfig={sortConfig} onSort={onSort} />
            </th>
            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400 text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {users.map((user) => (
            <tr
              key={user.id}
              className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
            >
              <td className="whitespace-nowrap px-4 py-3 text-gray-400 dark:text-gray-500">
                {user.id}
              </td>
              <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900 dark:text-white">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  {user.name}
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">
                {user.email}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  {user.role}
                </span>
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium
                    ${
                      user.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400'
                    }`}
                >
                  {user.status}
                </span>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right">
                <div className="flex items-center justify-end gap-1">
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
