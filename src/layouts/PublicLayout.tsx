import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { Menu, MessageCircle, Moon, Search, Sun, X } from 'lucide-react';
import { shortName, site } from '../config/site';
import { isDark, setDark } from '../theme/applyTheme';
import { cn } from '../components/ui';

const nav = [
  { href: '#top', label: 'الرئيسية' },
  { href: '#chapters', label: 'المنهج' },
  { href: '#free', label: 'حصص مجانية' },
  { href: '#pricing', label: 'الاشتراك' },
  { href: '#faq', label: 'أسئلة' },
];

/** Header + footer for pages anyone can open: landing, login, sign up, privacy. */
export function PublicLayout() {
  const [dark, setDarkState] = useState(isDark);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = useLocation().pathname === '/';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const toggle = () => { setDark(!dark); setDarkState(!dark); };
  // Section links scroll in place so they also work inside hash-routed builds.
  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
  };
  const focusSearch = () => {
    const el = document.getElementById('lesson-search') as HTMLInputElement | null;
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => el.focus({ preventScroll: true }), 450); }
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <header className={cn('sticky top-0 z-30 border-b transition-colors', scrolled ? 'border-line bg-surface/95 backdrop-blur' : 'border-transparent bg-surface')}>
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to="/" className="flex items-center gap-2" aria-label={site.teacherName}>
            <Logo />
            <span className="leading-tight">
              <span className="display block text-lg font-bold">{site.teacherName}</span>
              <span className="block text-[11px] text-ink-muted">في {site.subject}</span>
            </span>
          </Link>
          {onHome && (
            <nav className="mx-auto hidden gap-1 lg:flex" aria-label="أقسام الصفحة">
              {nav.map((n) => <a key={n.href} href={n.href} onClick={go(n.href)} className="rounded-ui px-3 py-2 text-sm font-medium text-ink-muted hover:bg-brand-soft hover:text-brand">{n.label}</a>)}
            </nav>
          )}
          <div className="ms-auto flex items-center gap-1 lg:ms-0">
            {onHome && <IconBtn label="دوّر على درس" onClick={focusSearch}><Search className="size-5" /></IconBtn>}
            <IconBtn label={dark ? 'الوضع الفاتح' : 'الوضع الليلي'} onClick={toggle}>{dark ? <Sun className="size-5" /> : <Moon className="size-5" />}</IconBtn>
            <Link to="/login" className="hidden h-10 items-center rounded-ui bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-strong sm:inline-flex">دخول الطلبة</Link>
            {onHome && <IconBtn label="القائمة" onClick={() => setOpen(!open)} className="lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</IconBtn>}
          </div>
        </div>
        {open && (
          <nav className="border-t border-line bg-surface px-4 py-2 lg:hidden" aria-label="أقسام الصفحة">
            {nav.map((n) => <a key={n.href} href={n.href} onClick={go(n.href)} className="block rounded-ui px-2 py-3 font-medium hover:bg-brand-soft">{n.label}</a>)}
            <Link to="/login" onClick={() => setOpen(false)} className="mt-1 mb-2 flex h-12 items-center justify-center rounded-ui bg-brand font-semibold text-white">دخول الطلبة</Link>
          </nav>
        )}
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-night pb-24 text-white/80 sm:pb-8">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2"><Logo light /><span className="display text-lg font-bold text-white">{site.teacherName}</span></div>
            <p className="mt-3 max-w-xs text-sm leading-7">{site.title}. شرح، وكويز بعد كل حصة، وتقرير لولي الأمر.</p>
          </div>
          <div className="text-sm">
            <p className="mb-2 font-semibold text-white">روابط</p>
            <ul className="space-y-1.5">
              <li><Link to="/signup" className="hover:text-white">اعمل حساب</Link></li>
              <li><Link to="/login" className="hover:text-white">دخول الطلبة</Link></li>
              <li><Link to="/reset" className="hover:text-white">نسيت كلمة السر</Link></li>
              <li><Link to="/privacy" className="hover:text-white">سياسة الخصوصية</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="mb-2 font-semibold text-white">كلّمنا</p>
            <a href={site.whatsappUrl} className="inline-flex items-center gap-2 rounded-ui border border-white/20 px-3 py-2 hover:bg-white/10">
              <MessageCircle className="size-4" aria-hidden />واتساب <span className="ltr num">{site.whatsapp}</span>
            </a>
            <p className="mt-2 text-xs text-white/60">الرد من 2 الظهر لـ 10 بالليل.</p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-4 pt-4 text-xs text-white/50">© <span className="num">{new Date().getFullYear()}</span> {shortName} · كل الحقوق محفوظة</div>
      </footer>
      <a href={site.whatsappUrl} aria-label="كلّم الدعم على واتساب"
        className="fixed bottom-4 left-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#1FA855] px-4 font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5">
        <MessageCircle className="size-5" aria-hidden /><span className="hidden sm:inline">الدعم</span>
      </a>
    </div>
  );
}

function IconBtn({ label, onClick, children, className }: { label: string; onClick: () => void; children: React.ReactNode; className?: string }) {
  return <button type="button" aria-label={label} title={label} onClick={onClick} className={cn('flex size-10 items-center justify-center rounded-ui text-ink-muted hover:bg-brand-soft hover:text-brand', className)}>{children}</button>;
}

/** A small mark: a DNA turn inside a rounded square. */
export function Logo({ light }: { light?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden>
      <rect width="40" height="40" rx="11" fill={light ? 'rgba(255,255,255,.12)' : 'var(--brand)'} />
      <path d="M13 8c0 8 14 8 14 16s-14 8-14 8M27 8c0 8-14 8-14 16s14 8 14 8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 13h10M15.5 27h9M18 20h4" stroke="#7FE6C0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
