import { Search } from 'lucide-react';
export default function SearchBar({ value, onChange, placeholder, autoFocus }: { value: string; onChange: (v: string) => void; placeholder: string; autoFocus?: boolean }) {
  return (
    <label className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5">
      <Search size={18} className="text-muted" />
      <input dir="auto" autoFocus={autoFocus} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="ar flex-1 bg-transparent outline-none text-lg" />
    </label>
  );
}
