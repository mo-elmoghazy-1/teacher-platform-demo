import { useState } from 'react';
import { BookOpen, ChartColumn, CircleCheck, House, Inbox, Lock, PlayCircle, Ticket, User } from 'lucide-react';
import { Badge, Button, Card, EmptyState, Input, Modal, Select, Skeleton, Table, useToast, type Column } from '../components/ui';
import { ThemePanel } from './ThemePanel';

interface PaymentRow { id: string; name: string; item: string; amount: number; status: 'pending' | 'approved' | 'rejected' }

const payments: PaymentRow[] = [
  { id: '1', name: 'يوسف محمد', item: 'يناير', amount: 200, status: 'pending' },
  { id: '2', name: 'مريم أشرف', item: 'ديسمبر', amount: 200, status: 'approved' },
  { id: '3', name: 'عمر خالد', item: 'الحصة 6', amount: 60, status: 'rejected' },
];

const statusBadge = {
  pending: <Badge tone="warn">بيتراجع</Badge>,
  approved: <Badge tone="ok">اتقبل</Badge>,
  rejected: <Badge tone="bad">اترفض</Badge>,
};

const columns: Column<PaymentRow>[] = [
  { key: 'name', header: 'الطالب', render: (r) => r.name },
  { key: 'item', header: 'عايز', render: (r) => r.item },
  { key: 'amount', header: 'المبلغ', render: (r) => <span className="num font-semibold">{r.amount} ج</span> },
  { key: 'status', header: 'الحالة', render: (r) => statusBadge[r.status] },
];

/** Component library + theme playground. Route: /ui (dev only later). */
export function UiGallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">مكتبة المكونات</h1>
      <p className="mt-1 text-ink-muted">كل الزراير والخانات والكروت اللي الموقع هيتبني منها.</p>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[360px_1fr]">
        <div className="lg:sticky lg:top-6"><ThemePanel /></div>

        <div className="space-y-6">
          <Section title="الزراير">
            <div className="flex flex-wrap gap-2">
              <Button>اشترك دلوقتي</Button>
              <Button variant="secondary" icon={<PlayCircle className="size-5" />}>شوف حصة مجانية</Button>
              <Button variant="ghost">نسيت كلمة السر؟</Button>
              <Button variant="danger">رفض</Button>
              <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }}>جرّب التحميل</Button>
              <Button disabled>مقفول</Button>
              <Button size="sm">صغير</Button>
            </div>
          </Section>

          <Section title="الخانات">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="الاسم بالكامل" placeholder="يوسف محمد عبد الله" />
              <Input label="رقم موبايلك" ltr inputMode="numeric" defaultValue="0112345" error="الرقم لازم يبدأ بـ 01 ويكون 11 رقم" />
              <Input label="رقم موبايل ولي الأمر" ltr inputMode="numeric" placeholder="01XXXXXXXXX" help="عشان يتابع مستواك." />
              <Select label="المحافظة" optional placeholder="اختار" options={[{ value: 'cairo', label: 'القاهرة' }, { value: 'giza', label: 'الجيزة' }]} />
            </div>
          </Section>

          <Section title="الحالات">
            <div className="flex flex-wrap gap-2">
              <Badge tone="brand">مجانية</Badge>
              <Badge tone="ok" icon={<CircleCheck className="size-3.5" />}>ناجح</Badge>
              <Badge tone="warn">بعد يومين</Badge>
              <Badge tone="bad">موقوف</Badge>
              <Badge>مسودة</Badge>
            </div>
          </Section>

          <div className="grid gap-6 md:grid-cols-2">
            <Section title="شكل شاشة الطالب">
              <PhoneSample />
            </Section>
            <div className="space-y-6">
              <Section title="جدول (لوحة المدرس)">
                <Card className="overflow-hidden"><Table columns={columns} rows={payments} rowKey={(r) => r.id} /></Card>
              </Section>
              <Section title="لسه مفيش حاجة">
                <Card><EmptyState icon={<Inbox className="size-6" />} title="مفيش تحويلات مستنية" body="أول ما طالب يبعت إيصال هيظهر هنا." /></Card>
              </Section>
              <Section title="بيحمّل">
                <Card className="space-y-3 p-4"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /><Skeleton className="h-24 w-full" /></Card>
              </Section>
              <Section title="نافذة ورسالة سريعة">
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => setModalOpen(true)}>افتح نافذة</Button>
                  <Button variant="secondary" onClick={() => toast('اتفعّل الكود', 'ok')}>رسالة نجاح</Button>
                  <Button variant="secondary" onClick={() => toast('الكود ده اتستخدم قبل كده', 'bad')}>رسالة خطأ</Button>
                </div>
              </Section>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="رفض التحويل"
        footer={<><Button variant="danger" onClick={() => setModalOpen(false)}>رفض</Button><Button variant="secondary" onClick={() => setModalOpen(false)}>إلغاء</Button></>}
      >
        <Input label="سبب الرفض" placeholder="مثلًا: الإيصال مش واضح" help="الطالب هيشوف السبب ده." />
      </Modal>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-ink-muted">{title}</h2>
      {children}
    </section>
  );
}

/** A small slice of the course screen, to judge colors on a real layout. */
function PhoneSample() {
  const lessons = [
    { n: 1, t: 'الكهربية التيارية', s: 'done' },
    { n: 2, t: 'الدرقية وجارات الدرقية', s: 'done' },
    { n: 3, t: 'البنكرياس والكظرية', s: 'now' },
    { n: 4, t: 'التغذية الراجعة', s: 'locked' },
  ] as const;
  return (
    <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[28px] border border-line bg-canvas">
      <div className="p-4">
        <p className="font-bold">صباح الخير، يوسف</p>
        <Card className="mt-3 p-4">
          <p className="text-sm text-ink-muted num">20 حصة · 6 امتحانات</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-line"><div className="h-full w-[45%] rounded-full bg-brand" /></div>
            <span className="text-sm font-semibold text-brand num">45%</span>
          </div>
        </Card>
        <Card className="mt-3 divide-y divide-line">
          {lessons.map((l) => (
            <div key={l.n} className={l.s === 'now' ? 'flex items-center gap-3 bg-brand-soft p-3.5' : 'flex items-center gap-3 p-3.5'}>
              {l.s === 'done' && <CircleCheck className="size-6 text-ok" />}
              {l.s === 'now' && <PlayCircle className="size-6 text-brand" />}
              {l.s === 'locked' && <Lock className="size-6 text-ink-muted" />}
              <span className={l.s === 'locked' ? 'text-ink-muted' : 'font-medium'}><span className="num">{l.n}</span>. {l.t}</span>
            </div>
          ))}
        </Card>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button size="sm" className="h-11" icon={<Ticket className="size-4" />}>عندي كود</Button>
          <Button size="sm" className="h-11" variant="secondary">ادفع بالتحويل</Button>
        </div>
      </div>
      <nav className="grid grid-cols-4 border-t border-line bg-surface text-[11px]">
        {[[House, 'الرئيسية', false], [BookOpen, 'كورساتي', true], [ChartColumn, 'نتايجي', false], [User, 'حسابي', false]].map(([Icon, label, on]) => {
          const I = Icon as typeof House;
          return (
            <span key={label as string} className={on ? 'flex h-16 flex-col items-center justify-center gap-0.5 font-semibold text-brand' : 'flex h-16 flex-col items-center justify-center gap-0.5 text-ink-muted'}>
              <I className="size-5" />{label as string}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
