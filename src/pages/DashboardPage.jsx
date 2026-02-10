import { useMemo, useState, useEffect } from 'react';
import { Users, ShieldCheck, Activity, TrendingUp, UserCheck, UserX } from 'lucide-react';
import { Card } from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useActivity } from '../hooks/useActivity';
import { SkeletonStats } from '../components/ui/Skeleton';
import MOCK_USERS from '../data/mockUsers';

const statCards = [
  { label: 'Total Users', icon: Users, accent: 'border-l-blue-500' },
  { label: 'Active', icon: UserCheck, accent: 'border-l-emerald-500' },
  { label: 'Inactive', icon: UserX, accent: 'border-l-amber-500' },
  { label: 'Admins', icon: ShieldCheck, accent: 'border-l-violet-500' },
];

// Pure CSS bar chart component
function BarChart({ data, maxValue }) {
  return (
    <div className="flex items-end gap-3 sm:gap-4 h-44">
      {data.map((item) => {
        const heightPercent = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
        return (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {item.value}
            </span>
            <div className="relative w-full flex-1 flex items-end">
              <div
                className={`w-full rounded-sm transition-all duration-700 ease-out ${item.color}`}
                style={{ height: `${heightPercent}%`, minHeight: item.value > 0 ? '4px' : '0' }}
              />
            </div>
            <span className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 text-center leading-tight">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// Pure CSS donut chart component
function DonutChart({ segments, size = 128 }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let cumulative = 0;

  const gradientParts = segments.map((seg) => {
    const start = (cumulative / total) * 360;
    cumulative += seg.value;
    const end = (cumulative / total) * 360;
    return `${seg.color} ${start}deg ${end}deg`;
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div
          className="rounded-full"
          style={{
            width: size,
            height: size,
            background: `conic-gradient(${gradientParts.join(', ')})`,
            WebkitMask: `radial-gradient(circle, transparent 55%, black 56%)`,
            mask: `radial-gradient(circle, transparent 55%, black 56%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-700 dark:text-gray-300">{total}</span>
        </div>
      </div>
      <div className="flex gap-4">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: seg.color }} />
            {seg.label} ({seg.value})
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [users] = useLocalStorage('app_users', MOCK_USERS);
  const { logs } = useActivity();

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const activeCount = users.filter((u) => u.status === 'Active').length;
  const inactiveCount = users.filter((u) => u.status === 'Inactive').length;
  const adminCount = users.filter((u) => u.role === 'Admin').length;

  const stats = [users.length, activeCount, inactiveCount, adminCount];

  // Role distribution for bar chart
  const roleData = useMemo(() => {
    const roleMap = {};
    users.forEach((u) => {
      roleMap[u.role] = (roleMap[u.role] || 0) + 1;
    });
    const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500', 'bg-rose-500'];
    return Object.entries(roleMap).map(([role, count], i) => ({
      label: role,
      value: count,
      color: colors[i % colors.length],
    }));
  }, [users]);

  const maxRoleValue = Math.max(...roleData.map((d) => d.value), 1);

  // Status donut chart
  const statusSegments = useMemo(() => [
    { label: 'Active', value: activeCount, color: '#10b981' },
    { label: 'Inactive', value: inactiveCount, color: '#f59e0b' },
  ], [activeCount, inactiveCount]);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.name}
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Here&apos;s what&apos;s happening with your users today.
        </p>
      </div>

      {/* Stats */}
      {loading ? (
        <SkeletonStats />
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {statCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className={`rounded-lg border border-gray-200 bg-white p-4 border-l-[3px] ${card.accent}
                dark:border-gray-800 dark:bg-gray-900 dark:border-l-[3px] animate-fade-in-up`}>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{card.label}</p>
                  <Icon size={16} className="text-gray-400 dark:text-gray-500" />
                </div>
                <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {stats[i]}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Role Distribution Bar Chart */}
        <Card>
          <Card.Header>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
              Users by Role
            </h2>
          </Card.Header>
          <Card.Body>
            <BarChart data={roleData} maxValue={maxRoleValue} />
          </Card.Body>
        </Card>

        {/* Status Donut Chart */}
        <Card>
          <Card.Header>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
              User Status
            </h2>
          </Card.Header>
          <Card.Body className="flex items-center justify-center py-8">
            <DonutChart segments={statusSegments} />
          </Card.Body>
        </Card>
      </div>

      {/* Recent Activity + Recent Users */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <Card.Header>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
              Recent Activity
            </h2>
          </Card.Header>
          <Card.Body className="p-0">
            {logs.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-400 dark:text-gray-500">
                No recent activity
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800 max-h-64 overflow-y-auto">
                {logs.slice(0, 8).map((log) => (
                  <div key={log.id} className="flex items-center gap-3 px-4 py-2.5 sm:px-5">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{log.action}</p>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0 tabular-nums">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Recent Users */}
        <Card>
          <Card.Header>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
              Recent Users
            </h2>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {users.slice(0, 6).map((u) => (
                <div key={u.id} className="flex items-center gap-3 px-4 py-2.5 sm:px-5 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                      {u.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{u.name}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{u.email}</p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium
                      ${u.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400'
                      }`}
                  >
                    {u.status}
                  </span>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
