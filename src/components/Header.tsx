import { ReactNode } from 'react';
import ThemeToggle from './ThemeToggle';
export default function Header({ dark, toggle, left, right }: { dark: boolean; toggle: () => void; left?: ReactNode; right?: ReactNode }) {
  return (
    <header className="safe-t flex items-center gap-2 px-4 py-3 border-b border-line bg-surface">
      {left}<h1 className="flex-1 text-lg font-semibold tracking-wide text-accent">Maanshe Quran</h1>{right}<ThemeToggle dark={dark} toggle={toggle} />
    </header>
  );
}
