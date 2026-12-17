import { NavLink, Outlet } from 'react-router';
import { BookOpen, ChartColumn, House, User } from 'lucide-react';
import { cn } from '../components/ui';

const tabs = [
  { to: '/app', label: 'الرئيسية', icon: House, end: true },
  { to: '/app/courses', label: 'كورساتي', icon: BookOpen, end: false },
  { to: '/app/results', label: 'نتايجي', icon: ChartColumn, end: false },
  { to: '/app/me', label: 'حسابي', icon: User, end: false },
];

/** Student area: phone-width column with a bottom tab bar. */
export function StudentLayout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col bg-canvas">
      <main className="flex-1 px-4 pb-24 pt-4">
        <Outlet />
      </main>
      <nav aria-label="القائمة الرئيسية" className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto grid h-16 max-w-lg grid-cols-4">
          {tabs.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => cn('flex flex-col items-center justify-center gap-0.5 text-[11px]', isActive ? 'font-semibold text-brand' : 'text-ink-muted')}
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

/** Full-screen mode for quizzes: no tab bar so nothing distracts or gets tapped by mistake. */
export function FocusLayout() {
  return (
    <div className="mx-auto min-h-dvh max-w-lg bg-canvas">
      <Outlet />
    </div>
  );
}
