import { Link } from 'react-router';
import { Construction } from 'lucide-react';
import { Card, EmptyState } from '../components/ui';

/** Stand-in for screens that get built in later phases. Shows which phase. */
export function Placeholder({ title, phase, note }: { title: string; phase: number; note?: string }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <Card className="mt-4">
        <EmptyState
          icon={<Construction className="size-6" />}
          title={`الشاشة دي هتتبني في المرحلة ${phase}`}
          body={note ?? 'التصميم بتاعها موجود في design/mockups.'}
        />
      </Card>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="text-5xl font-bold text-brand num">404</p>
      <h1 className="mt-3 text-xl font-semibold">الصفحة دي مش موجودة</h1>
      <p className="mt-1 text-ink-muted">يمكن اللينك فيه غلطة، أو الصفحة اتشالت.</p>
      <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-ui bg-brand px-5 font-semibold text-white hover:bg-brand-strong">ارجع للرئيسية</Link>
    </div>
  );
}
