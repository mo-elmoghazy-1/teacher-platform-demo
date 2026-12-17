import { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import { BookOpen, ClipboardList, LayoutDashboard, Megaphone, Menu, ScrollText, Settings, ShieldCheck, Ticket, Users, Wallet, X } from 'lucide-react';
import { cn } from '../components/ui';
import { shortName } from '../config/site';

const links = [
  { to: '/teacher', label: 'نظرة عامة', icon: LayoutDashboard, end: true },
  { to: '/teacher/courses', label: 'الكورسات', icon: BookOpen },
  { to: '/teacher/codes', label: 'الأكواد', icon: Ticket },
  { to: '/teacher/payments', label: 'التحويلات', icon: Wallet },
  { to: '/teacher/students', label: 'الطلبة', icon: Users },
  { to: '/teacher/quizzes', label: 'الامتحانات', icon: ClipboardList },
  { to: '/teacher/news', label: 'الإعلانات', icon: Megaphone },
  { to: '/teacher/audit', label: 'سجل العمليات', icon: ScrollText },
  { to: '/teacher/settings', label: 'الإعدادات', icon: Settings },
];

/** Teacher dashboard: sidebar on the right (RTL); on small screens it opens from a menu button. */
export function TeacherLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-dvh">
      {open && <div className="fixed inset-0 z-20 bg-ink/30 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-30 flex w-64 flex-col border-l border-line bg-surface px-3 py-5 transition-transform lg:static lg:translate-x-0',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="mb-3 flex items-start justify-between border-b border-line px-3 pb-4">
          <div>
            <div className="text-lg font-bold">{shortName}</div>
            <div className="text-xs text-ink-muted">لوحة المدرس</div>
          </div>
          <button type="button" className="rounded-ui p-1 lg:hidden" onClick={() => setOpen(false)} aria-label="اقفل القائمة"><X className="size-5" /></button>
        </div>
        <nav aria-label="لوحة المدرس" className="flex flex-col gap-0.5">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) => cn('flex items-center gap-2.5 rounded-ui px-3 py-2.5 text-sm', isActive ? 'bg-brand-soft font-semibold text-brand' : 'text-ink hover:bg-canvas')}
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        {/* Becomes a real status once Supabase MFA is wired in phase 4. */}
        <div className="mt-auto flex items-center gap-2 border-t border-line px-3 pt-4 text-xs text-ink-muted">
          <ShieldCheck className="size-4" aria-hidden />
          التحقق بخطوتين: هيتفعل في مرحلة الدخول
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex h-14 items-center gap-3 border-b border-line bg-surface px-4 lg:hidden">
          <button type="button" onClick={() => setOpen(true)} className="rounded-ui p-1.5" aria-label="افتح القائمة"><Menu className="size-6" /></button>
          <span className="font-semibold">{shortName}</span>
        </header>
        <main className="mx-auto max-w-6xl p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
