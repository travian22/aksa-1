import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const icons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export default function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();
  const Icon = icons[theme];

  return (
    <button
      onClick={cycleTheme}
      className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600
        dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors"
      title={`Theme: ${theme}`}
      aria-label={`Current theme: ${theme}. Click to switch.`}
    >
      <Icon size={18} />
    </button>
  );
}
