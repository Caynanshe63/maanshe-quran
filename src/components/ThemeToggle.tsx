import { Moon, Sun } from 'lucide-react';
export default function ThemeToggle({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  return <button onClick={toggle} aria-label={dark ? 'Switch to white mode' : 'Switch to dark mode'} aria-pressed={dark} className="p-2 rounded-full border border-line text-accent">{dark ? <Sun size={20} /> : <Moon size={20} />}</button>;
}
