import { useEffect, useState } from 'react';
import { load, save } from '../lib/storage';
export function useTheme() {
  const [dark, setDark] = useState<boolean>(() => load('dark', false));
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); save('dark', dark);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0e1714' : '#0f3d2e'); }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}
