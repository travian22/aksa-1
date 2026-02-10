import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useActivity } from '../hooks/useActivity';
import { Button, Input } from '../components/ui';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const { addLog } = useActivity();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = login(username, password);
      if (result.success) {
        toast.success('Login Successful', 'Welcome back!');
        addLog('Login', `User "${username}" logged in`);
        navigate('/dashboard', { replace: true });
      } else {
        setError(result.message);
        toast.error('Login Failed', result.message);
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="flex min-h-screen">
      {/* Left - Branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />
        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-bold text-white mb-4">
            AksaPanel
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            A modern dashboard for managing users, tracking activity, and monitoring your system at a glance.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-700" />
            <span className="text-xs text-gray-500 uppercase tracking-wider">Built with React</span>
            <div className="h-px flex-1 bg-gray-700" />
          </div>
        </div>
      </div>

      {/* Right - Login form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12 bg-white dark:bg-gray-900">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AksaPanel</h2>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Enter your credentials to access the dashboard
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Username"
              type="text"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight size={16} />}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Demo credentials: <span className="font-medium text-gray-600 dark:text-gray-400">admin</span> / <span className="font-medium text-gray-600 dark:text-gray-400">123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
