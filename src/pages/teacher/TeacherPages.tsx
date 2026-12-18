import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  Ban, Check, ChevronDown, ChevronLeft, Clock, Copy, Download, FileSpreadsheet, FileUp, GripVertical, Image, ImagePlus, LoaderCircle, Plus, Printer, Search, ShieldCheck, Smartphone, Trash2, TriangleAlert,
} from 'lucide-react';
import { Badge, Button, Card, EmptyState, Input, Modal, Select, Table, cn, useToast, type Column } from '../../components/ui';
import { shortName, site } from '../../config/site';
import {
  alerts, announcements, audit, codeBatches, course, demoCode, paymentQueue, quiz, revenueByMonth, stats, students, topLessons, type PaymentReq, type StudentRow,
} from '../../demo/data';

// Teacher dashboard screens for the client demo. Data is fake; buttons show what would happen.

function PageHead({ title, sub, actions }: { title: string; sub?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl font-bold">{title}</h1>{sub && <p className="mt-1 text-sm text-ink-muted">{sub}</p>}</div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const egp = (n: number) => n.toLocaleString('en-US');

export function TeacherOverview() {
  const max = Math.max(...revenueByMonth.map((r) => r.v));
  return (
    <div>
      <PageHead title={`صباح الخير، ${shortName.replace('أ. ', 'أستاذ ')}`} sub="الأربعاء 17 ديسمبر" actions={<Link to="/teacher/courses/lesson/new" className="inline-flex h-10 items-center gap-2 rounded-ui bg-brand px-4 text-sm font-semibold text-white"><Plus className="size-4" />حصة جديدة</Link>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="طلبة مشتركين" value={String(stats.students)} note={<span className="text-ok">+{stats.newThisMonth} الشهر ده</span>} />
        <Kpi label="دخل ديسمبر" value={`${egp(stats.revenue)} ج`} note="أكواد 62% · تحويل 38%" />
        <Kpi label="تحويلات مستنية" value={String(stats.pending)} valueClass="text-warn" note={<Link to="/teacher/payments" className="font-semibold text-brand">راجعهم ←</Link>} />
        <Kpi label="بيتفرجوا دلوقتي" value={String(stats.watchingNow)} note="آخر 5 دقايق" />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="border-b border-line p-5 font-semibold">أكتر حصص اتشافت الأسبوع ده</p>
          <Table
            rowKey={(r) => r.title}
            rows={topLessons}
            columns={[
              { key: 't', header: 'الحصة', render: (r) => r.title },
              { key: 'v', header: 'مشاهدات', render: (r) => <span className="num">{r.views}</span> },
              { key: 'w', header: 'متوسط المشاهدة', render: (r) => <span className="num">{r.avgWatch}%</span> },
              { key: 'p', header: 'نجاح الامتحان', render: (r) => <span className={cn('num', r.pass < 50 && 'font-semibold text-warn')}>{r.pass}%</span> },
            ]}
          />
        </Card>
        <Card>
          <p className="border-b border-line p-5 font-semibold">محتاج انتباهك</p>
          <ul className="divide-y divide-line text-sm">
            {alerts.map((a) => (
              <li key={a.text} className="flex gap-3 p-4">
                {a.icon === 'warn' ? <TriangleAlert className="size-5 shrink-0 text-warn" /> : a.icon === 'device' ? <Smartphone className="size-5 shrink-0 text-ink-muted" /> : <Clock className="size-5 shrink-0 text-ink-muted" />}
                {a.text}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card className="mt-4 p-5">
        <p className="font-semibold">الدخل آخر 4 شهور</p>
        <div className="mt-4 flex h-40 items-end gap-6" role="img" aria-label={revenueByMonth.map((r) => `${r.m} ${r.v}`).join('، ')}>
          {revenueByMonth.map((r, i) => (
            <div key={r.m} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-xs num">{egp(r.v)}</span>
              <div className={cn('w-full max-w-16 rounded-t', i === revenueByMonth.length - 1 ? 'bg-brand' : 'bg-brand-muted')} style={{ height: `${(r.v / max) * 100}%` }} />
              <span className="text-xs text-ink-muted">{r.m}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Kpi({ label, value, note, valueClass }: { label: string; value: string; note: React.ReactNode; valueClass?: string }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className={cn('mt-2 text-3xl font-bold num', valueClass)}>{value}</p>
      <p className="mt-1 text-xs text-ink-muted">{note}</p>
    </Card>
  );
}

export function TeacherCourses() {
  const [openMonth, setOpenMonth] = useState('dec');
  const statusOf = (n: number) => (n <= 5 ? <Badge tone="ok">منشورة</Badge> : <Badge>مسودة</Badge>);
  return (
    <div>
      <PageHead title="الكورسات" actions={<><select className="h-10 rounded-ui border border-line bg-surface px-3 text-sm"><option>تالتة ثانوي</option><option>تانية ثانوي</option><option>أولى ثانوي</option></select><Button size="sm" className="h-10" icon={<Plus className="size-4" />}>شهر جديد</Button></>} />
      <Card>
        <div className="flex items-center justify-between border-b border-line p-5">
          <div><p className="font-semibold">{course.title}</p><p className="text-sm text-ink-muted"><span className="num">4</span> شهور · <span className="num">20</span> حصة · <span className="num">142</span> مشترك</p></div>
          <Badge tone="ok">منشور</Badge>
        </div>
        <div className="divide-y divide-line">
          {[...course.months].reverse().map((m) => {
            const open = openMonth === m.id;
            const lessons = m.id === 'dec' ? [...m.lessons, { id: 'd6', n: 6, title: 'المكثفات', minutes: 0, state: 'open' as const, watched: 0 }] : m.lessons;
            return (
              <div key={m.id} className="p-5">
                <div className="flex items-center justify-between">
                  <button type="button" onClick={() => setOpenMonth(open ? '' : m.id)} className="flex items-center gap-2 font-semibold">
                    {open ? <ChevronDown className="size-4" /> : <ChevronLeft className="size-4" />}{m.name}
                    <span className="text-sm font-normal text-ink-muted">· <span className="num">{m.price}</span> ج · <span className="num">30</span> يوم · <span className="num">{lessons.length}</span> حصص</span>
                  </button>
                  <Link to="/teacher/courses/lesson/new" className="inline-flex h-9 items-center gap-1 rounded-ui border border-line px-3 text-sm font-semibold"><Plus className="size-4" />حصة</Link>
                </div>
                {open && (
                  lessons.length ? (
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead><tr className="text-xs text-ink-muted">{['', 'الحصة', 'الفيديو', 'PDF', 'امتحان', 'الحالة', ''].map((h, i) => <th key={i} className="border-b border-line bg-canvas px-3 py-2 text-right font-semibold">{h}</th>)}</tr></thead>
                        <tbody>
                          {lessons.map((l) => (
                            <tr key={l.id} className="border-b border-line/60 last:border-0">
                              <td className="px-3 py-3"><GripVertical className="size-4 text-ink-muted" /></td>
                              <td className="px-3 py-3"><span className="num">{l.n}</span>. {l.title} {l.state === 'free' && <Badge tone="brand">مجانية</Badge>}</td>
                              <td className="px-3 py-3">{l.n === 6 ? <span className="text-xs text-warn">بيترفع</span> : <Check className="size-4 text-ok" />}</td>
                              <td className="px-3 py-3">{l.state === 'free' || l.n === 6 ? <span className="text-ink-muted">—</span> : <Check className="size-4 text-ok" />}</td>
                              <td className="px-3 py-3">{l.state === 'free' || l.n === 6 ? <span className="text-ink-muted">—</span> : <span className="num">5 أسئلة</span>}</td>
                              <td className="px-3 py-3">{statusOf(l.n)}</td>
                              <td className="px-3 py-3"><Link to={`/teacher/courses/lesson/${l.id}`} className="font-semibold text-brand">تعديل</Link></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : <EmptyState icon={<Plus className="size-6" />} title="لسه مفيش حصص في الشهر ده" body="ضيف أول حصة وارفع الفيديو بتاعها." />
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

export function LessonEditor() {
  const toast = useToast();
  const { lessonId } = useParams();
  const isNew = lessonId === 'new';
  return (
    <div>
      <p className="text-sm text-ink-muted"><Link to="/teacher/courses" className="hover:text-ink">الكورسات</Link> / تالتة ثانوي / ديسمبر</p>
      <PageHead title={isNew ? 'حصة جديدة' : '6. المكثفات'} actions={<><Button size="sm" variant="secondary" className="h-10" onClick={() => toast('اتحفظت مسودة', 'ok')}>احفظ مسودة</Button><Button size="sm" className="h-10" onClick={() => toast('الحصة اتنشرت للطلبة', 'ok')}>انشر</Button></>} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card className="space-y-4 p-5">
            <Input label="اسم الحصة" defaultValue={isNew ? '' : 'المكثفات'} />
            <Input label="رقم الفيديو على Bunny" ltr defaultValue={isNew ? '' : 'a1b2c3d4-5e6f-7a8b-9c0d-ef1234567890'} help="ارفع الفيديو على مكتبة Bunny الأول، وبعدين انسخ رقمه هنا." />
            {!isNew && <div className="flex gap-2 rounded-ui bg-warn-soft p-3 text-sm text-warn"><LoaderCircle className="mt-0.5 size-4 animate-spin" />الفيديو لسه بيتجهز على Bunny (<span className="num">62%</span>).</div>}
          </Card>
          <Card className="p-5">
            <p className="mb-2 text-sm font-medium">ملف PDF</p>
            <label className="block cursor-pointer rounded-ui border-2 border-dashed border-line p-6 text-center text-sm text-ink-muted">
              <FileUp className="mx-auto size-6" /><span className="mt-2 block">اسحب الملف هنا أو اختار</span>
              <input type="file" accept="application/pdf" className="sr-only" />
            </label>
          </Card>
        </div>
        <div className="space-y-4">
          <Card className="space-y-4 p-5 text-sm">
            <label className="flex items-center justify-between"><span className="font-medium">حصة مجانية (عرض)</span><input type="checkbox" className="size-5 accent-[var(--brand)]" /></label>
            <Select label="لازم ينجح في امتحان" options={[{ value: 'q5', label: 'امتحان الحصة 5' }, { value: '', label: 'مفيش شرط' }]} />
            <Input label="المدة" value="48 دقيقة" disabled help="بتتحسب من Bunny." />
          </Card>
          <Card className="p-5">
            <p className="font-semibold">امتحان الحصة</p>
            <p className="mt-1 text-sm text-ink-muted">مفيش امتحان لسه.</p>
            <Link to="/teacher/quizzes" className="mt-3 inline-flex h-9 items-center gap-1 rounded-ui border border-line px-3 text-sm font-semibold"><Plus className="size-4" />اعمل امتحان</Link>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function CodesPage() {
  const [count, setCount] = useState(150);
  const [batch, setBatch] = useState<string[] | null>(null);
  const toast = useToast();
  return (
    <div>
      <PageHead title="الأكواد" sub="الأكواد بتتباع في السنتر والمكتبات، والطالب بيفعّلها من التطبيق." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4 p-5">
          <p className="font-semibold">دفعة جديدة</p>
          <Input label="اسم الدفعة" defaultValue="سنتر ربيع — يناير" />
          <Select label="الكود بيفتح إيه" options={[{ value: 'jan', label: 'شهر يناير — تالتة ثانوي' }, { value: 'term', label: 'الترم كامل — تالتة ثانوي' }]} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="العدد" type="number" min={1} max={1000} value={count} onChange={(e) => setCount(Number(e.target.value))} />
            <Input label="مدة الاشتراك" defaultValue="30 يوم" />
          </div>
          <Input label="آخر يوم للتفعيل" ltr type="date" defaultValue="2027-01-31" />
          <Button fullWidth onClick={() => setBatch(Array.from({ length: Math.min(count, 6) }, demoCode))}>اعمل <span className="num">{count}</span> كود</Button>
          <p className="text-xs text-ink-muted">الأكواد بتتحفظ متشفرة. هتنزلها مرة واحدة بس بعد ما تتعمل.</p>
        </Card>
        <Card className="lg:col-span-2">
          <p className="border-b border-line p-5 font-semibold">الدفعات</p>
          <Table
            rowKey={(r) => r.id}
            rows={codeBatches}
            columns={[
              { key: 'l', header: 'الدفعة', render: (r) => r.label },
              { key: 's', header: 'بتفتح', render: (r) => r.scope },
              { key: 'u', header: 'اتستخدم', render: (r) => <div className="flex items-center gap-2"><div className="h-1.5 w-20 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${(r.used / r.total) * 100}%` }} /></div><span className="num">{r.used} / {r.total}</span></div> },
              { key: 'e', header: 'آخر يوم', render: (r) => <span className={cn('num', r.endsWarn && 'text-warn')}>{r.ends}</span> },
              { key: 'a', header: '', render: (r) => r.used < r.total && <div className="flex gap-3 whitespace-nowrap"><button type="button" onClick={() => toast('اتنزل ملف CSV', 'ok')} className="flex items-center gap-1 font-semibold text-brand"><FileSpreadsheet className="size-4" />CSV</button><button type="button" onClick={() => toast('اتنزل ملف كروت للطباعة', 'ok')} className="flex items-center gap-1 font-semibold text-brand"><Printer className="size-4" />كروت</button></div> },
            ]}
          />
        </Card>
      </div>
      <Modal open={!!batch} onClose={() => setBatch(null)} title={`اتعمل ${count} كود`} footer={<><Button size="sm" icon={<FileSpreadsheet className="size-4" />} onClick={() => setBatch(null)}>نزّل CSV</Button><Button size="sm" variant="secondary" icon={<Printer className="size-4" />} onClick={() => setBatch(null)}>كروت PDF</Button></>}>
        <p className="text-sm text-ink-muted">دي أول أكواد في الدفعة. نزّلهم دلوقتي، لأنهم مش هيظهروا تاني.</p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {batch?.map((c) => <li key={c} className="ltr rounded-ui bg-canvas px-3 py-2 text-center font-semibold tracking-wider">{c}</li>)}
        </ul>
      </Modal>
    </div>
  );
}

export function PaymentsPage() {
  const [queue, setQueue] = useState<PaymentReq[]>(paymentQueue);
  const [selected, setSelected] = useState<string>(paymentQueue[0].id);
  const [reason, setReason] = useState('');
  const [rejecting, setRejecting] = useState(false);
  const toast = useToast();
  const current = queue.find((p) => p.id === selected);

  const resolve = (approved: boolean) => {
    if (!current) return;
    const rest = queue.filter((p) => p.id !== current.id);
    setQueue(rest);
    setSelected(rest[0]?.id ?? '');
    setReason('');
    setRejecting(false);
    toast(approved ? `اتقبل. ${current.name} اتفتحله ${current.item}` : 'اترفض، والطالب هيشوف السبب', approved ? 'ok' : 'info');
  };

  return (
    <div>
      <PageHead title="التحويلات" sub="راجع الإيصال، وبعدين اقبل أو ارفض. القبول بيفتح الاشتراك على طول." actions={<span className="text-sm text-ink-muted">مستنية: <b className="num text-warn">{queue.length}</b></span>} />
      {queue.length === 0 ? (
        <Card><EmptyState icon={<Check className="size-6" />} title="خلصت كل التحويلات" body="أول ما طالب يبعت إيصال هيظهر هنا." /></Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_420px]">
          <Card className="divide-y divide-line self-start">
            {queue.map((p) => (
              <button key={p.id} type="button" onClick={() => setSelected(p.id)} className={cn('flex w-full items-center gap-4 p-4 text-right', p.id === selected && 'bg-brand-soft')}>
                <div className="flex-1"><p className="font-medium">{p.name}</p><p className="text-xs text-ink-muted">{p.item} · {p.method} · {p.ago}</p></div>
                <p className="font-bold num">{p.amount} ج</p>
              </button>
            ))}
          </Card>
          {current && (
            <Card className="p-5">
              <p className="text-lg font-semibold">{current.name}</p>
              <p className="ltr text-right text-sm text-ink-muted">{current.phone}</p>
              <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
                <dt className="text-ink-muted">عايز</dt><dd>{current.item}</dd>
                <dt className="text-ink-muted">المبلغ</dt><dd className="font-semibold num">{current.amount} ج</dd>
                <dt className="text-ink-muted">الطريقة</dt><dd>{current.method}</dd>
                <dt className="text-ink-muted">رقم العملية</dt><dd className="ltr text-right num">{current.ref}</dd>
              </dl>
              <div className="mt-4 flex h-56 items-center justify-center gap-2 rounded-card bg-line/70 text-sm text-ink-muted"><Image className="size-5" />صورة الإيصال</div>
              <p className="mt-1 text-xs text-ink-muted">لينك الصورة بيخلص بعد 5 دقايق عشان محدش غيرك يشوفها.</p>
              {rejecting ? (
                <div className="mt-4 space-y-3">
                  <Input label="سبب الرفض" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="مثلًا: الإيصال مش واضح" help="الطالب هيشوف السبب ده." />
                  <div className="grid grid-cols-2 gap-2"><Button variant="danger" disabled={!reason.trim()} onClick={() => resolve(false)}>أكّد الرفض</Button><Button variant="secondary" onClick={() => setRejecting(false)}>رجوع</Button></div>
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-2"><Button icon={<Check className="size-5" />} onClick={() => resolve(true)}>قبول</Button><Button variant="danger" onClick={() => setRejecting(true)}>رفض</Button></div>
              )}
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

const statusBadge: Record<StudentRow['status'], React.ReactNode> = {
  active: <Badge tone="ok">شغال</Badge>,
  none: <Badge>مش مشترك</Badge>,
  blocked: <Badge tone="bad">موقوف</Badge>,
};

export function StudentsPage() {
  const [q, setQ] = useState('');
  const [grade, setGrade] = useState('');
  const rows = useMemo(() => students.filter((s) => (!q || s.name.includes(q) || s.phone.replace(/\D/g, '').includes(q)) && (!grade || s.grade === grade)), [q, grade]);
  const columns: Column<StudentRow>[] = [
    { key: 'n', header: 'الطالب', render: (s) => <Link to={`/teacher/students/${s.id}`} className="block"><span className="font-medium hover:text-brand">{s.name}</span><span className="ltr block text-right text-xs text-ink-muted">{s.phone}</span></Link> },
    { key: 'g', header: 'الصف', render: (s) => s.grade },
    { key: 's', header: 'الاشتراك', render: (s) => <span className={cn(s.subWarn && 'text-warn')}>{s.sub}</span> },
    { key: 'l', header: 'آخر دخول', render: (s) => s.last },
    { key: 'a', header: 'متوسط', render: (s) => <span className="num">{s.avg}%</span> },
    { key: 'd', header: 'أجهزة', render: (s) => <span className="num">{s.devices}/2</span> },
    { key: 'st', header: 'الحالة', render: (s) => statusBadge[s.status] },
  ];
  return (
    <div>
      <PageHead title="الطلبة" sub={`${stats.students} طالب`} actions={
        <>
          <div className="relative"><Search className="absolute right-3 top-3 size-4 text-ink-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="اسم أو رقم موبايل" className="h-10 w-64 rounded-ui border border-line bg-surface pr-9 pl-3 text-sm" /></div>
          <select value={grade} onChange={(e) => setGrade(e.target.value)} className="h-10 rounded-ui border border-line bg-surface px-3 text-sm"><option value="">كل الصفوف</option><option>أولى</option><option>تانية</option><option>تالتة</option></select>
        </>
      } />
      <Card className="overflow-hidden"><Table columns={columns} rows={rows} rowKey={(s) => s.id} empty={<EmptyState icon={<Search className="size-6" />} title="مفيش طالب بالاسم ده" />} /></Card>
    </div>
  );
}

export function StudentDetail() {
  const { studentId } = useParams();
  const s = students.find((x) => x.id === studentId) ?? students[0];
  const [devices, setDevices] = useState(s.devices);
  const [blocked, setBlocked] = useState(s.status === 'blocked');
  const toast = useToast();
  return (
    <div>
      <p className="text-sm text-ink-muted"><Link to="/teacher/students" className="hover:text-ink">الطلبة</Link> /</p>
      <PageHead
        title={s.name}
        sub={`${s.grade} ثانوي · سجّل 3 أكتوبر · ${s.phone}`}
        actions={<><Button size="sm" variant="secondary" className="h-10" icon={<Download className="size-4" />} onClick={() => toast('اتنزل ملف ببيانات الطالب', 'ok')}>صدّر بياناته</Button>
          <Button size="sm" variant="danger" className="h-10" icon={<Ban className="size-4" />} onClick={() => { setBlocked(!blocked); toast(blocked ? 'الحساب رجع يشتغل' : 'الحساب اتوقف وكل جلساته اتقفلت', 'info'); }}>{blocked ? 'شغّل الحساب' : 'وقّف الحساب'}</Button></>}
      />
      {blocked && <div className="mb-4 rounded-ui bg-bad-soft p-3 text-sm text-bad">الحساب ده موقوف. الطالب مش هيقدر يدخل.</div>}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <div className="flex items-center justify-between border-b border-line p-5"><span className="font-semibold">الأجهزة <span className="text-ink-muted num">{devices}/2</span></span>
            {devices > 0 && <button type="button" className="text-sm font-semibold text-brand" onClick={() => { setDevices(0); toast('الأجهزة اتمسحت. الطالب يقدر يدخل من موبايله الجديد.', 'ok'); }}>امسح الأجهزة</button>}</div>
          {devices > 0 ? (
            <div className="divide-y divide-line text-sm"><div className="p-4"><p className="ltr text-right font-medium">Samsung A54 · Chrome</p><p className="text-xs text-ok">شغال دلوقتي</p></div>{devices > 1 && <div className="p-4"><p className="ltr text-right font-medium">Windows · Edge</p><p className="text-xs text-ink-muted">12 ديسمبر</p></div>}</div>
          ) : <p className="p-5 text-sm text-ink-muted">مفيش أجهزة. أول جهاز يدخل منه هيتسجل.</p>}
        </Card>
        <Card>
          <div className="flex justify-between border-b border-line p-5 font-semibold">الاشتراكات<button type="button" className="text-sm text-brand" onClick={() => toast('اتضاف اشتراك يدوي', 'ok')}>+ إضافة يدوي</button></div>
          <div className="divide-y divide-line text-sm"><div className="flex justify-between p-4"><span>ديسمبر</span><span className="text-ink-muted">كود · لحد 31/12</span></div><div className="flex justify-between p-4"><span>نوفمبر</span><span className="text-ink-muted">تحويل · خلص</span></div></div>
        </Card>
        <Card>
          <p className="border-b border-line p-5 font-semibold">آخر الدرجات</p>
          <div className="divide-y divide-line text-sm"><div className="flex justify-between p-4"><span>امتحان الحصة 2</span><span className="font-semibold num">8/10</span></div><div className="flex justify-between p-4"><span>واجب الحصة 2</span><span className="font-semibold text-bad num">4/10</span></div><div className="flex justify-between p-4"><span>امتحان الحصة 1</span><span className="font-semibold num">9/10</span></div></div>
        </Card>
      </div>
      <Card className="mt-4">
        <p className="border-b border-line p-5 font-semibold">المشاهدة</p>
        <Table rowKey={(r) => r.t} rows={[{ t: '3. البنكرياس والكظرية', w: 40, d: 'النهارده' }, { t: '2. الدرقية وجارات الدرقية', w: 100, d: '14 ديسمبر' }, { t: '1. الغدة النخامية', w: 100, d: '10 ديسمبر' }]}
          columns={[{ key: 't', header: 'الحصة', render: (r) => r.t }, { key: 'w', header: 'اتفرج', render: (r) => <span className="num">{r.w}%</span> }, { key: 'd', header: 'آخر مرة', render: (r) => r.d }]} />
      </Card>
    </div>
  );
}

export function QuizBuilder() {
  const toast = useToast();
  const [questions, setQuestions] = useState(quiz.questions.map((q) => ({ ...q })));
  const [active, setActive] = useState(0);
  const q = questions[active];
  const update = (patch: Partial<typeof q>) => setQuestions((list) => list.map((x, i) => (i === active ? { ...x, ...patch } : x)));
  const add = (tf: boolean) => { setQuestions((l) => [...l, { q: '', choices: tf ? ['صح', 'غلط'] : ['', '', '', ''], correct: 0, why: '' }]); setActive(questions.length); };
  return (
    <div>
      <PageHead title={quiz.title} sub="تالتة ثانوي · ديسمبر · الحصة 3" actions={<><Link to="/app/quiz/q-d3" className="inline-flex h-10 items-center rounded-ui border border-line bg-surface px-4 text-sm font-semibold">معاينة كطالب</Link><Button size="sm" className="h-10" onClick={() => toast('الامتحان اتحفظ', 'ok')}>احفظ</Button></>} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            {questions.map((_, i) => <button key={i} type="button" onClick={() => setActive(i)} className={cn('size-9 rounded-ui text-sm font-semibold num', i === active ? 'bg-brand text-white' : 'border border-line bg-surface')}>{i + 1}</button>)}
          </div>
          <Card className="p-5">
            <div className="flex items-center justify-between"><span className="font-semibold">سؤال <span className="num">{active + 1}</span></span>
              <div className="flex gap-3 text-ink-muted"><button type="button" aria-label="ضيف صورة"><ImagePlus className="size-5" /></button><button type="button" aria-label="كرر السؤال" onClick={() => { setQuestions((l) => [...l, { ...q }]); setActive(questions.length); }}><Copy className="size-5" /></button>
                <button type="button" aria-label="امسح السؤال" disabled={questions.length === 1} onClick={() => { setQuestions((l) => l.filter((_, i) => i !== active)); setActive(Math.max(0, active - 1)); }}><Trash2 className="size-5" /></button></div></div>
            <textarea value={q.q} onChange={(e) => update({ q: e.target.value })} placeholder="اكتب السؤال" className="mt-3 h-24 w-full rounded-ui border border-line bg-surface p-3" />
            <div className="mt-4 space-y-2">
              {q.choices.map((c, k) => (
                <div key={k} className="flex items-center gap-3">
                  <input type="radio" name={`correct-${active}`} checked={q.correct === k} onChange={() => update({ correct: k })} className="size-5 accent-[var(--brand)]" aria-label="الإجابة الصح" />
                  <input value={c} onChange={(e) => update({ choices: q.choices.map((x, j) => (j === k ? e.target.value : x)) })} placeholder={`اختيار ${k + 1}`} className={cn('h-11 flex-1 rounded-ui border px-3', q.correct === k ? 'border-ok bg-ok-soft' : 'border-line bg-surface')} />
                  {q.correct === k && <span className="whitespace-nowrap text-xs text-ok">الإجابة الصح</span>}
                </div>
              ))}
            </div>
            <label className="mt-4 block text-sm font-semibold">شرح الإجابة<span className="font-normal text-ink-muted"> (الطالب بيشوفه بعد ما يسلّم)</span>
              <textarea value={q.why} onChange={(e) => update({ why: e.target.value })} placeholder="ليه دي الإجابة الصح؟ جملة أو اتنين" className="mt-1.5 h-20 w-full rounded-ui border border-line bg-surface p-3 font-normal" />
            </label>
            <div className="mt-4 grid grid-cols-2 gap-3"><Input label="الموضوع" defaultValue="البنكرياس والغدة الكظرية" /><Input label="الدرجة" type="number" defaultValue={1} /></div>
          </Card>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button variant="secondary" icon={<Plus className="size-4" />} onClick={() => add(false)}>سؤال اختيار من متعدد</Button>
            <Button variant="secondary" icon={<Plus className="size-4" />} onClick={() => add(true)}>سؤال صح وغلط</Button>
          </div>
        </div>
        <Card className="h-fit space-y-4 p-5 text-sm">
          <p className="font-semibold">الإعدادات</p>
          <Select label="النوع" options={[{ value: 'quiz', label: 'امتحان حصة' }, { value: 'hw', label: 'واجب' }, { value: 'exam', label: 'امتحان شهر' }]} />
          <div className="grid grid-cols-2 gap-3"><Input label="الوقت (دقايق)" type="number" defaultValue={15} /><Input label="المحاولات" type="number" defaultValue={2} /></div>
          <Input label="يفتح" ltr type="datetime-local" defaultValue="2026-12-17T18:00" />
          <Input label="يقفل" ltr type="datetime-local" defaultValue="2026-12-20T23:59" />
          <label className="flex items-center justify-between"><span>رتّب الأسئلة والاختيارات عشوائي</span><input type="checkbox" defaultChecked className="size-5 accent-[var(--brand)]" /></label>
          <label className="flex items-center justify-between"><span>اعرض الإجابات بعد ما يقفل</span><input type="checkbox" defaultChecked className="size-5 accent-[var(--brand)]" /></label>
        </Card>
      </div>
    </div>
  );
}

export function QuizzesList() {
  const rows = [
    { id: 'q-d3', t: 'امتحان الحصة 3', s: 'ديسمبر · تالتة', n: 5, st: <Badge tone="warn">مفتوح لحد 20/12</Badge>, avg: '—' },
    { id: 'q-d2', t: 'امتحان الحصة 2', s: 'ديسمبر · تالتة', n: 10, st: <Badge>مقفول</Badge>, avg: '78%' },
    { id: 'h-d2', t: 'واجب الحصة 2', s: 'ديسمبر · تالتة', n: 8, st: <Badge>مقفول</Badge>, avg: '64%' },
    { id: 'e-nov', t: 'امتحان شهر نوفمبر', s: 'نوفمبر · تالتة', n: 40, st: <Badge>مقفول</Badge>, avg: '71%' },
  ];
  return (
    <div>
      <PageHead title="الامتحانات والواجبات" actions={<Link to="/teacher/quizzes/q-d3" className="inline-flex h-10 items-center gap-2 rounded-ui bg-brand px-4 text-sm font-semibold text-white"><Plus className="size-4" />امتحان جديد</Link>} />
      <Card className="overflow-hidden">
        <Table rowKey={(r) => r.id} rows={rows} columns={[
          { key: 't', header: 'الامتحان', render: (r) => <Link to={`/teacher/quizzes/${r.id}`} className="font-medium hover:text-brand">{r.t}</Link> },
          { key: 's', header: 'تبع', render: (r) => r.s },
          { key: 'n', header: 'أسئلة', render: (r) => <span className="num">{r.n}</span> },
          { key: 'a', header: 'متوسط الطلبة', render: (r) => <span className="num">{r.avg}</span> },
          { key: 'st', header: 'الحالة', render: (r) => r.st },
        ]} />
      </Card>
    </div>
  );
}

export function NewsPage() {
  const [list, setList] = useState(announcements);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const toast = useToast();
  return (
    <div>
      <PageHead title="الإعلانات" sub="بتظهر للطلبة في الصفحة الرئيسية." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4 p-5">
          <p className="font-semibold">إعلان جديد</p>
          <Select label="لمين" options={[{ value: '3', label: 'تالتة ثانوي' }, { value: 'all', label: 'كل الصفوف' }]} />
          <Input label="العنوان" value={title} onChange={(e) => setTitle(e.target.value)} />
          <div><label className="mb-1.5 block text-sm font-medium">الرسالة</label><textarea value={body} onChange={(e) => setBody(e.target.value)} className="h-32 w-full rounded-ui border border-line bg-surface p-3" /></div>
          <Button fullWidth disabled={!title.trim() || !body.trim()} onClick={() => { setList([{ title, body, when: 'دلوقتي', to: 'تالتة' }, ...list]); setTitle(''); setBody(''); toast('الإعلان اتنشر', 'ok'); }}>انشر</Button>
        </Card>
        <div className="space-y-3 lg:col-span-2">
          {list.map((a) => (
            <Card key={a.title + a.when} className="p-5">
              <div className="flex justify-between gap-3"><span className="font-semibold">{a.title}</span><span className="text-xs text-ink-muted">{a.when} · {a.to}</span></div>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{a.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AuditPage() {
  return (
    <div>
      <PageHead title="سجل العمليات" sub="كل حاجة بتتعمل من حساب المدرس بتتسجل هنا ومينفعش تتمسح." />
      <Card className="overflow-hidden">
        <Table rowKey={(r) => r.at + r.action} rows={audit} columns={[
          { key: 'at', header: 'الوقت', render: (r) => <span className="num whitespace-nowrap">{r.at}</span> },
          { key: 'who', header: 'مين', render: () => shortName },
          { key: 'a', header: 'العملية', render: (r) => <Badge tone={r.tone}>{r.action}</Badge> },
          { key: 't', header: 'على', render: (r) => r.target },
          { key: 'd', header: 'تفاصيل', className: 'text-ink-muted', render: (r) => r.details },
        ]} />
      </Card>
    </div>
  );
}

export function SettingsPage() {
  const toast = useToast();
  return (
    <div>
      <PageHead title="الإعدادات" actions={<Button size="sm" className="h-10" onClick={() => toast('اتحفظ', 'ok')}>احفظ</Button>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4 p-5">
          <p className="font-semibold">بيانات الدفع اللي بتظهر للطلبة</p>
          <Input label="حساب إنستا باي" ltr defaultValue={site.instapay} />
          <Input label="رقم فودافون كاش" ltr defaultValue={site.vodafoneCash} />
        </Card>
        <Card className="space-y-4 p-5">
          <p className="font-semibold">التواصل</p>
          <Input label="رقم واتساب" ltr defaultValue="010XXXXXXXX" />
          <Input label="سعر الشهر" type="number" defaultValue={site.monthlyPrice} />
        </Card>
        <Card className="p-5 lg:col-span-2">
          <p className="flex items-center gap-2 font-semibold"><ShieldCheck className="size-5 text-ok" />الأمان</p>
          <p className="mt-2 text-sm text-ink-muted">حساب المدرس بيدخل بكلمة سر + كود من تطبيق على الموبايل (التحقق بخطوتين). الطالب بيدخل من جهازين بس، وجلسة واحدة في نفس الوقت.</p>
        </Card>
      </div>
    </div>
  );
}
