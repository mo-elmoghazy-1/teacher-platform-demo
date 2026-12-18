import { NavLink } from 'react-router';
import { cn } from '../components/ui';

const links = [
  { to: '/', label: 'صفحة المدرس', end: true },
  { to: '/app', label: 'الطالب' },
  { to: '/teacher', label: 'لوحة المدرس' },
  { to: '/parent/demo', label: 'ولي الأمر' },
  { to: '/ui', label: 'الألوان' },
];

/** Thin strip on top of every page in the client demo, to jump between the three views. */
export function DemoBar() {
  return (
    <div className="bg-night text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 overflow-x-auto px-3 py-1.5 text-xs whitespace-nowrap">
        <span className="rounded-full bg-white/15 px-2 py-0.5 font-semibold">نسخة عرض · البيانات تجريبية</span>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => cn('rounded px-1.5 py-0.5', isActive ? 'bg-white text-[#0E1C26] font-semibold' : 'text-white/80 hover:text-white')}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
