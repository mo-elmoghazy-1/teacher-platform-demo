import { Link, Outlet } from 'react-router';
import { shortName } from '../config/site';

/** Header + footer for pages anyone can open: landing, login, sign up, privacy. */
export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-line bg-surface">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link to="/" className="text-lg font-bold">{shortName}</Link>
          <Link to="/login" className="rounded-ui px-2 py-1 text-sm font-semibold text-brand hover:bg-brand-soft">تسجيل الدخول</Link>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-ink-muted">
          <span>© <span className="num">{new Date().getFullYear()}</span> {shortName}</span>
          <nav className="flex gap-4">
            <Link to="/privacy" className="hover:text-ink">سياسة الخصوصية</Link>
            <Link to="/login" className="hover:text-ink">دخول الطلبة</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
