import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import {
  ArrowRight, Bell, ChevronLeft, ChevronRight, CircleCheck, Clock, Copy, FileText, ImageUp, Info, Laptop, Lock, LogOut, PlayCircle, Smartphone, Ticket, Timer,
} from 'lucide-react';
import { Badge, Button, Card, Input, cn, useToast } from '../../components/ui';
import { site } from '../../config/site';
import { Img } from '../../components/fx/Img';
import { allLessons, announcements, chart, course, devices, payRequests, quiz, results, student, upcoming, weakTopics, type Lesson } from '../../demo/data';

// Student screens for the client demo. Data is fake (src/demo/data.ts); actions only show messages.

function Header({ title, back }: { title: string; back?: string }) {
  return (
    <div className="mb-4 flex h-10 items-center gap-3">
      {back && <Link to={back} aria-label="رجوع" className="-mr-1 rounded-ui p-1"><ArrowRight className="size-6" /></Link>}
      <h1 className="text-lg font-bold">{title}</h1>
    </div>
  );
}

function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('h-2 rounded-full bg-line', className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-brand" style={{ width: `${value}%` }} />
    </div>
  );
}

const current = allLessons.find((l) => l.state === 'now')!;

export function StudentHome() {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-lg font-bold">صباح الخير، {student.first}</p>
          <Badge tone="brand">{student.grade}</Badge>
        </div>
        <span className="relative rounded-ui p-1"><Bell className="size-6" aria-label="الإشعارات" /><span className="absolute left-1 top-1 size-2.5 rounded-full bg-bad" /></span>
      </div>

      <h2 className="mb-2 font-semibold">كمّل من مكان ما وقفت</h2>
      <Card className="overflow-hidden">
        <Link to={`/app/lessons/${current.id}`} className="relative flex aspect-video items-center justify-center overflow-hidden bg-night"><Img name="ch2" sizes="(min-width: 768px) 600px, 92vw" className="absolute inset-0 size-full object-cover opacity-55" /><span className="relative flex size-16 items-center justify-center rounded-full bg-white/15 backdrop-blur"><PlayCircle className="size-10 text-white" /></span></Link>
        <div className="p-4">
          <p className="text-xs text-ink-muted">{current.month} · الحصة <span className="num">{current.n}</span></p>
          <p className="mt-1 font-semibold">{current.title}</p>
          <Progress value={current.watched} className="mt-3 h-1.5" />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-ink-muted">اتفرجت <span className="num">{current.watched}%</span></span>
            <Link to={`/app/lessons/${current.id}`} className="inline-flex h-9 items-center rounded-ui bg-brand px-4 text-sm font-semibold text-white">كمّل</Link>
          </div>
        </div>
      </Card>

      <h2 className="mb-2 mt-6 font-semibold">امتحانات جاية</h2>
      <Card className="divide-y divide-line">
        {upcoming.map((u) => (
          <div key={u.title} className="flex items-center justify-between p-4">
            <div><p className="font-medium">{u.title}</p><p className="text-xs text-ink-muted num">{u.when}</p></div>
            <Badge tone={u.tone}>{u.badge}</Badge>
          </div>
        ))}
      </Card>

      <h2 className="mb-2 mt-6 font-semibold">كورساتي</h2>
      <Link to="/app/courses"><Card className="p-4">
        <p className="font-semibold">{course.title} — ديسمبر</p>
        <p className="mt-1 text-sm text-ink-muted"><span className="num">12</span> من <span className="num">20</span> حصة</p>
        <p className="mt-2 flex items-center gap-1 text-xs text-warn"><Clock className="size-4" />متاح لحد 31 ديسمبر</p>
      </Card></Link>

      <h2 className="mb-2 mt-6 font-semibold">من المدرس</h2>
      <div className="space-y-2">
        {announcements.map((a) => (
          <Card key={a.title} className="p-4"><p className="text-xs text-ink-muted">{a.when}</p><p className="mt-1 font-medium">{a.title}</p><p className="mt-1 text-sm leading-6 text-ink-muted">{a.body}</p></Card>
        ))}
      </div>
    </div>
  );
}

const stateIcon: Record<Lesson['state'], React.ReactNode> = {
  done: <CircleCheck className="size-6 text-ok" />,
  now: <PlayCircle className="size-6 text-brand" />,
  open: <PlayCircle className="size-6 text-brand" />,
  free: <PlayCircle className="size-6 text-brand" />,
  locked: <Lock className="size-6 text-ink-muted" />,
};

export function CoursePage() {
  const [monthId, setMonthId] = useState('dec');
  const month = course.months.find((m) => m.id === monthId)!;
  return (
    <div>
      <Header title={course.title} />
      <Card className="p-4">
        <p className="text-sm text-ink-muted"><span className="num">{course.lessonsCount}</span> حصة · <span className="num">{course.quizzesCount}</span> امتحانات</p>
        <div className="mt-2 flex items-center gap-3"><Progress value={course.progress} className="flex-1" /><span className="text-sm font-semibold text-brand num">{course.progress}%</span></div>
      </Card>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {course.months.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={m.id === monthId} onClick={() => setMonthId(m.id)}
            className={cn('inline-flex h-9 shrink-0 items-center gap-1 rounded-full px-4 text-sm', m.id === monthId ? 'bg-brand font-semibold text-white' : 'border border-line bg-surface', !m.owned && m.id !== monthId && 'text-ink-muted')}>
            {!m.owned && <Lock className="size-3.5" />}{m.name}
          </button>
        ))}
      </div>

      {month.owned ? (
        <Card className="mt-4 divide-y divide-line">
          {month.lessons.map((l) => {
            const row = (
              <div className={cn('flex items-center gap-3 p-4', l.state === 'now' && 'bg-brand-soft/60')}>
                {stateIcon[l.state]}
                <div className="flex-1">
                  <p className={l.state === 'locked' ? 'font-medium text-ink-muted' : 'font-medium'}><span className="num">{l.n}</span>. {l.title}</p>
                  <p className="text-xs text-ink-muted">
                    {l.lockReason ?? <><span className="num">{l.minutes}</span> دقيقة{l.score && <> · <span className="num">{l.score}</span></>}{l.state === 'now' && <> · اتفرجت <span className="num">{l.watched}%</span></>}</>}
                  </p>
                </div>
                {l.state === 'free' && <Badge tone="brand">مجانية</Badge>}
              </div>
            );
            return l.state === 'locked' ? <div key={l.id}>{row}</div> : <Link key={l.id} to={`/app/lessons/${l.id}`} className="block">{row}</Link>;
          })}
        </Card>
      ) : (
        <Card className="mt-4 p-5">
          <div className="flex items-center justify-between"><p className="flex items-center gap-2 font-semibold"><Lock className="size-4" />شهر {month.name}</p><p className="text-lg font-bold text-brand num">{month.price} ج</p></div>
          <p className="mt-2 text-sm text-ink-muted">اشترك عشان تفتح حصص الشهر والواجبات والامتحانات.</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to="/app/redeem" className="inline-flex h-11 items-center justify-center gap-2 rounded-ui bg-brand text-sm font-semibold text-white"><Ticket className="size-4" />عندي كود</Link>
            <Link to="/app/pay" className="inline-flex h-11 items-center justify-center rounded-ui border border-line bg-surface text-sm font-semibold">ادفع بالتحويل</Link>
          </div>
        </Card>
      )}
    </div>
  );
}

/** Watermark text jumps to a random spot; real app: every 20-40 s, demo: every 4 s so the client sees it. */
function Watermark({ text }: { text: string }) {
  const [pos, setPos] = useState({ top: 10, left: 10 });
  useEffect(() => {
    const t = setInterval(() => setPos({ top: 8 + Math.random() * 70, left: 4 + Math.random() * 55 }), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <span aria-hidden className="pointer-events-none absolute select-none whitespace-nowrap text-xs font-semibold text-white/40 transition-all duration-700" style={{ top: `${pos.top}%`, left: `${pos.left}%` }}>
      {text}
    </span>
  );
}

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = allLessons.find((l) => l.id === lessonId) ?? current;
  const index = allLessons.indexOf(lesson);
  const prev = allLessons[index - 1];
  const next = allLessons[index + 1];
  const [tab, setTab] = useState<'files' | 'quiz'>('files');
  return (
    <div className="-mx-4 -mt-4">
      <div className="flex h-12 items-center gap-3 px-4">
        <Link to="/app/courses" aria-label="رجوع"><ArrowRight className="size-6" /></Link>
        <span className="text-sm text-ink-muted">{lesson.month} · الحصة <span className="num">{lesson.n}</span></span>
      </div>
      <div className="relative aspect-video overflow-hidden bg-night">
        <Img name="ch2" eager sizes="(min-width: 768px) 700px, 100vw" className="absolute inset-0 size-full object-cover opacity-45" />
        <div className="absolute inset-0 flex items-center justify-center"><span className="flex size-16 items-center justify-center rounded-full bg-white/15"><PlayCircle className="size-9 text-white" /></span></div>
        <div className="ltr absolute inset-x-0 bottom-0 flex h-8 items-center gap-3 px-3 text-xs text-white/80 num"><span>12:04 / {lesson.minutes}:00</span><div className="h-1 flex-1 rounded bg-white/20"><div className="h-full rounded bg-white" style={{ width: `${Math.max(lesson.watched, 5)}%` }} /></div></div>
        <Watermark text={`${student.name.split(' ').slice(0, 2).join(' ')} · 4821 · ${student.session}`} />
      </div>
      <div className="px-4">
        <h1 className="mt-4 text-xl font-bold">{lesson.title}</h1>
        <p className="mt-1 text-sm text-ink-muted"><span className="num">{lesson.minutes}</span> دقيقة · اتفرجت <span className="num">{lesson.watched}%</span></p>
        <div className="mt-4 flex border-b border-line text-sm" role="tablist">
          {(['files', 'quiz'] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn('px-4 py-3', tab === t ? 'border-b-2 border-brand font-semibold text-brand' : 'text-ink-muted')}>
              {t === 'files' ? 'الملفات' : 'الامتحان'}
            </button>
          ))}
        </div>
        {tab === 'files' ? (
          <Card className="mt-4 flex items-center gap-3 p-4">
            <FileText className="size-6 text-bad" />
            <div className="flex-1"><p className="font-medium">ملزمة الحصة {lesson.n}</p><p className="text-xs text-ink-muted ltr text-right num">PDF · 2.1 MB</p></div>
            <Button size="sm" variant="secondary">افتح</Button>
          </Card>
        ) : (
          <Card className="mt-4 p-4">
            <p className="font-semibold">{quiz.title}</p>
            <p className="mt-1 text-sm text-ink-muted"><span className="num">{quiz.questions.length}</span> أسئلة · <span className="num">{quiz.minutes}</span> دقيقة · محاولتين</p>
            <Link to={`/app/quiz/${quiz.id}`} className="mt-4 flex h-12 items-center justify-center rounded-ui bg-brand font-semibold text-white">ابدأ الامتحان</Link>
          </Card>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {prev ? <Link to={`/app/lessons/${prev.id}`} className="inline-flex h-11 items-center justify-center gap-1 rounded-ui border border-line bg-surface text-sm font-semibold"><ChevronRight className="size-4" />اللي فاتت</Link> : <span />}
          {next && next.state !== 'locked' ? <Link to={`/app/lessons/${next.id}`} className="inline-flex h-11 items-center justify-center gap-1 rounded-ui border border-line bg-surface text-sm font-semibold">الجاية<ChevronLeft className="size-4" /></Link>
            : <span className="inline-flex h-11 items-center justify-center gap-1 rounded-ui border border-line text-sm text-ink-muted"><Lock className="size-4" />الجاية مقفولة</span>}
        </div>
        <p className="mt-4 flex items-center gap-1 text-xs text-ink-muted"><Info className="size-4" />الفيديو عليه اسمك عشان يحمي حقوق المدرس.</p>
      </div>
    </div>
  );
}

export function RedeemPage() {
  const [code, setCode] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const submit = () => {
    const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (clean.length !== 12) return setError('الكود 12 حرف. راجعه تاني.');
    setError('');
    setDone(true);
  };
  return (
    <div>
      <Header title="تفعيل كود" back="/app/courses" />
      <p className="leading-7 text-ink-muted">اكتب الكود اللي على الكارت اللي اشتريته من السنتر أو المكتبة.</p>
      <div className="mt-6">
        <Input label="الكود" ltr value={code} onChange={(e) => setCode(e.target.value)} placeholder="ABCD-EFGH-JKMN" className="h-14 text-center text-xl font-semibold tracking-[0.2em]" help="12 حرف. مفيش فيه 0 ولا O ولا 1 ولا I عشان ميتلخبطوش." error={error} />
      </div>
      <Button fullWidth className="mt-4" onClick={submit}>فعّل الكود</Button>
      {done && (
        <div className="mt-6 rounded-card border border-ok/20 bg-ok-soft p-4">
          <p className="flex items-center gap-2 font-semibold text-ok"><CircleCheck className="size-5" />اتفعّل</p>
          <p className="mt-2 text-sm leading-6">{course.title} — شهر يناير<br /><span className="text-ink-muted">متاح لحد 15 فبراير</span></p>
          <Link to="/app/courses" className="mt-3 inline-flex h-9 items-center rounded-ui bg-brand px-4 text-sm font-semibold text-white">روح للكورس</Link>
        </div>
      )}
      <div className="mt-3 flex gap-2 rounded-card border border-warn/20 bg-warn-soft p-4 text-sm leading-6 text-warn"><Timer className="size-5 shrink-0" />لو جربت 5 أكواد غلط، هتستنى 15 دقيقة قبل ما تجرب تاني.</div>
    </div>
  );
}

export function PayPage() {
  const [method, setMethod] = useState<'instapay' | 'vf'>('instapay');
  const [file, setFile] = useState<string>('');
  const toast = useToast();
  const target = method === 'instapay' ? site.instapay : site.vodafoneCash;
  return (
    <div>
      <Header title="ادفع بالتحويل" back="/app/courses" />
      <Card className="flex items-center justify-between p-4">
        <div><p className="text-xs text-ink-muted">هتشترك في</p><p className="font-semibold">{course.title} — يناير</p></div>
        <p className="text-2xl font-bold num">{site.monthlyPrice} ج</p>
      </Card>

      <h2 className="mt-6 flex items-center gap-2 font-semibold"><span className="flex size-6 items-center justify-center rounded-full bg-brand text-xs text-white num">1</span>حوّل المبلغ</h2>
      <div className="mt-2 space-y-2" role="radiogroup">
        {([['instapay', 'إنستا باي'], ['vf', 'فودافون كاش']] as const).map(([id, label]) => (
          <button key={id} type="button" role="radio" aria-checked={method === id} onClick={() => setMethod(id)} className={cn('w-full rounded-card border bg-surface p-4 text-right', method === id ? 'border-2 border-brand' : 'border-line')}>
            <span className="font-medium">{label}</span>
            {method === id && (
              <span className="mt-2 flex items-center justify-between rounded-ui bg-canvas px-3 py-2">
                <span className="ltr font-semibold">{target}</span>
                <span role="button" tabIndex={0} onClick={(e) => { e.stopPropagation(); toast('اتنسخ', 'ok'); }} className="text-ink-muted"><Copy className="size-4" /></span>
              </span>
            )}
          </button>
        ))}
      </div>

      <h2 className="mt-6 flex items-center gap-2 font-semibold"><span className="flex size-6 items-center justify-center rounded-full bg-brand text-xs text-white num">2</span>ارفع صورة الإيصال</h2>
      <label className="mt-2 block cursor-pointer rounded-card border-2 border-dashed border-line bg-surface p-6 text-center">
        <ImageUp className="mx-auto size-8 text-ink-muted" />
        <span className="mt-2 block font-medium">{file || 'اختار صورة'}</span>
        <span className="mt-1 block text-xs text-ink-muted">JPG أو PNG أو PDF · أقل من 5 ميجا</span>
        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name ?? '')} />
      </label>
      <div className="mt-4"><Input label="رقم العملية أو الرقم اللي حوّلت منه" ltr /></div>
      <Button fullWidth className="mt-4" onClick={() => toast('الطلب اتبعت. المدرس هيراجعه.', 'ok')}>ابعت الطلب</Button>

      <h2 className="mb-2 mt-8 font-semibold">طلباتي</h2>
      <Card className="divide-y divide-line text-sm">
        {payRequests.map((r) => (
          <div key={r.item} className="p-3">
            <div className="flex items-center justify-between"><span>{r.item} · <span className="num">{r.amount}</span> ج</span>
              {r.status === 'pending' ? <Badge tone="warn">بيتراجع</Badge> : r.status === 'approved' ? <Badge tone="ok">اتقبل</Badge> : <Badge tone="bad">اترفض</Badge>}
            </div>
            {'reason' in r && <p className="mt-1 text-xs text-ink-muted">السبب: {r.reason}</p>}
          </div>
        ))}
      </Card>
    </div>
  );
}

export function ResultsPage() {
  const [filter, setFilter] = useState<'all' | 'quiz' | 'homework'>('all');
  const list = results.filter((r) => filter === 'all' || r.kind === filter);
  return (
    <div>
      <Header title="نتايجي" />
      <div className="grid grid-cols-3 gap-2">
        <Stat value="82%" label="متوسطك" /><Stat value="9" label="امتحانات" /><Stat value="14" label="حصة اتفرجت" />
      </div>
      <Card className="mt-4 p-4">
        <p className="text-sm font-semibold">آخر 6 امتحانات</p>
        <div className="mt-4 flex h-32 items-end gap-3" role="img" aria-label={`درجات آخر 6 امتحانات: ${chart.join('، ')}`}>
          {chart.map((v, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className={cn('text-xs num', i === chart.length - 1 && 'font-bold')}>{v}</span>
              <div className={cn('w-full rounded-t', i === chart.length - 1 ? 'bg-brand' : 'bg-brand-muted')} style={{ height: `${v}%` }} />
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-4 flex gap-2 text-sm">
        {([['all', 'الكل'], ['quiz', 'امتحانات'], ['homework', 'واجبات']] as const).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setFilter(id)} className={cn('h-9 rounded-full px-4', filter === id ? 'bg-brand font-semibold text-white' : 'border border-line bg-surface')}>{label}</button>
        ))}
      </div>
      <Card className="mt-3 divide-y divide-line">
        {list.map((r) => {
          const pct = (r.score / r.max) * 100;
          return (
            <div key={r.title} className="flex items-center justify-between p-4">
              <div><p className="font-medium">{r.title}</p><p className="text-xs text-ink-muted num">{r.date}</p></div>
              <Badge tone={pct >= 60 ? 'ok' : 'bad'}><span className="num">{r.score}/{r.max}</span></Badge>
            </div>
          );
        })}
      </Card>
      <h2 className="mb-2 mt-6 font-semibold">نقط محتاجة مراجعة</h2>
      <Card className="space-y-3 p-4">
        {weakTopics.map((w) => (
          <div key={w.topic}><div className="flex justify-between text-sm"><span>{w.topic}</span><span className={cn('num', w.pct < 50 ? 'text-bad' : 'text-warn')}>{w.pct}%</span></div><Progress value={w.pct} className="mt-1 h-1.5" /></div>
        ))}
      </Card>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return <Card className="p-3"><p className="text-xl font-bold num">{value}</p><p className="text-xs text-ink-muted">{label}</p></Card>;
}

export function MePage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [link, setLink] = useState(true);
  return (
    <div>
      <Header title="حسابي" />
      <Card className="flex items-center gap-3 p-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft text-lg font-bold text-brand">{student.first[0]}</span>
        <div><p className="font-semibold">{student.name}</p><p className="ltr text-right text-sm text-ink-muted">{student.phoneMasked}</p></div>
      </Card>

      <h2 className="mb-2 mt-6 font-semibold">أجهزتك <span className="text-sm font-normal text-ink-muted">(<span className="num">2</span> من <span className="num">2</span>)</span></h2>
      <Card className="divide-y divide-line">
        {devices.map((d) => (
          <div key={d.name} className="flex items-center gap-3 p-4">
            {d.current ? <Smartphone className="size-5" /> : <Laptop className="size-5" />}
            <div><p className="font-medium ltr text-right">{d.name}</p><p className={cn('text-xs', d.current ? 'text-ok' : 'text-ink-muted')}>{d.last}</p></div>
          </div>
        ))}
      </Card>
      <p className="mt-2 text-xs text-ink-muted">عشان تغيّر جهاز، كلّم المدرس.</p>

      <h2 className="mb-2 mt-6 font-semibold">تقرير ولي الأمر</h2>
      <Card className="p-4">
        <p className="text-sm leading-6 text-ink-muted">ابعت اللينك ده لولي أمرك عشان يشوف حضورك ودرجاتك. اللينك بيخلص بعد 30 يوم.</p>
        {link ? (
          <>
            <div className="mt-3 flex gap-2">
              <input readOnly value="…/parent/8fK2-x9Qa" className="ltr h-11 flex-1 rounded-ui border border-line bg-canvas px-3 text-sm" />
              <Button size="sm" variant="secondary" className="h-11" aria-label="انسخ اللينك" onClick={() => toast('اتنسخ', 'ok')}><Copy className="size-4" /></Button>
            </div>
            <div className="mt-3 flex gap-4 text-sm">
              <Link to="/parent/demo" className="font-semibold text-brand">شوف التقرير</Link>
              <button type="button" className="font-semibold text-bad" onClick={() => { setLink(false); toast('اللينك اتلغى', 'info'); }}>الغي اللينك</button>
            </div>
          </>
        ) : <Button size="sm" className="mt-3" onClick={() => setLink(true)}>اعمل لينك جديد</Button>}
      </Card>

      <Card className="mt-6 divide-y divide-line text-sm">
        <Link to="/reset" className="flex items-center justify-between p-4">غيّر كلمة السر<ChevronLeft className="size-4" /></Link>
        <Link to="/privacy" className="flex items-center justify-between p-4">سياسة الخصوصية<ChevronLeft className="size-4" /></Link>
        <button type="button" onClick={() => toast('الطلب اتبعت للمدرس', 'info')} className="flex w-full items-center justify-between p-4 text-bad">اطلب مسح حسابي<ChevronLeft className="size-4" /></button>
        <button type="button" onClick={() => navigate('/')} className="flex w-full items-center justify-between p-4">خروج<LogOut className="size-4" /></button>
      </Card>
    </div>
  );
}

// ---------- Quiz (focus mode) ----------

export function QuizPage() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(quiz.minutes * 60);
  const sent = useRef(false);

  const finish = () => {
    if (sent.current) return;
    sent.current = true;
    const score = quiz.questions.reduce((s, q, k) => s + (answers[k] === q.correct ? 1 : 0), 0);
    navigate(`/app/quiz/${quiz.id}/result`, { state: { score, total: quiz.questions.length, used: quiz.minutes * 60 - left, answers } });
  };

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (left === 0) finish(); });

  const q = quiz.questions[i];
  const letters = ['أ', 'ب', 'ج', 'د'];
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  const last = i === quiz.questions.length - 1;

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="flex h-14 items-center justify-between border-b border-line bg-surface px-4">
        <Link to={`/app/lessons/d3`} aria-label="اقفل الامتحان" className="text-sm text-ink-muted">خروج</Link>
        <span className="text-sm font-semibold">{quiz.title}</span>
        <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-sm num', left < 120 ? 'border-warn bg-warn-soft text-warn' : 'border-line bg-canvas')}><Clock className="size-4" />{mm}:{ss}</span>
      </div>
      <div className="flex-1 px-4 pb-6">
        <div className="mt-4 flex justify-between text-sm"><span className="font-semibold">سؤال <span className="num">{i + 1}</span> من <span className="num">{quiz.questions.length}</span></span><span className="text-ink-muted">جاوبت <span className="num">{Object.keys(answers).length}</span></span></div>
        <Progress value={((i + 1) / quiz.questions.length) * 100} className="mt-2 h-1.5" />
        <p className="mt-6 text-lg font-semibold leading-8">{q.q}</p>
        <div className="mt-5 space-y-2" role="radiogroup">
          {q.choices.map((c, k) => {
            const on = answers[i] === k;
            return (
              <button key={c} type="button" role="radio" aria-checked={on} onClick={() => setAnswers((a) => ({ ...a, [i]: k }))}
                className={cn('flex w-full items-center gap-3 rounded-card p-4 text-right', on ? 'border-2 border-brand bg-brand-soft font-semibold' : 'border border-line bg-surface')}>
                <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full text-sm', on ? 'bg-brand text-white' : 'border border-line')}>{letters[k]}</span>
                <span className="num">{c}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="sticky bottom-0 grid grid-cols-2 gap-2 border-t border-line bg-surface p-4">
        <Button variant="secondary" disabled={i === 0} onClick={() => setI(i - 1)}>السابق</Button>
        {last ? <Button onClick={finish}>سلّم الامتحان</Button> : <Button onClick={() => setI(i + 1)}>التالي</Button>}
      </div>
    </div>
  );
}

export function QuizResultPage() {
  const state = (useLocation().state ?? {}) as { score?: number; total?: number; used?: number; answers?: Record<number, number> };
  const picked = state.answers ?? { 0: 1, 1: 0, 2: 0, 3: 2, 4: 0 };
  const total = state.total ?? quiz.questions.length;
  const score = state.score ?? 4;
  const wrong = total - score;
  const passed = score / total >= 0.6;
  const minutes = Math.max(1, Math.round((state.used ?? 660) / 60));
  return (
    <div className="px-4 pb-8">
      <div className="flex h-14 items-center gap-3"><Link to="/app/lessons/d3" aria-label="رجوع"><ArrowRight className="size-6" /></Link><span className="font-semibold">نتيجة {quiz.title}</span></div>
      <div className="mt-2">
        <Badge tone={passed ? 'ok' : 'bad'}>{passed ? 'ناجح' : 'محتاج تعيد'}</Badge>
        <p className="mt-3 text-5xl font-bold num">{score} <span className="text-2xl text-ink-muted">من {total}</span></p>
        <p className="mt-2 text-sm text-ink-muted">خلصته في <span className="num">{minutes}</span> دقيقة · المحاولة <span className="num">1</span> من <span className="num">2</span></p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2 text-center">
        <Card className="p-3"><p className="text-xl font-bold text-ok num">{score}</p><p className="text-xs text-ink-muted">صح</p></Card>
        <Card className="p-3"><p className="text-xl font-bold text-bad num">{wrong}</p><p className="text-xs text-ink-muted">غلط</p></Card>
        <Card className="p-3"><p className="text-xl font-bold num">{quiz.attempts - 1}</p><p className="text-xs text-ink-muted">محاولة فاضلة</p></Card>
      </div>
      <h2 className="mb-2 mt-6 font-semibold">راجع إجاباتك</h2>
      <ol className="space-y-2">
        {quiz.questions.map((q, k) => {
          const mine = picked[k];
          const right = mine === q.correct;
          return (
            <li key={q.q}>
              <Card className={cn('p-4 text-sm leading-6', right ? 'border-ok/40' : 'border-bad/40')}>
                <p className="font-semibold"><span className="num">{k + 1}.</span> {q.q}</p>
                {mine === undefined
                  ? <p className="mt-2 text-warn">مجاوبتش على السؤال ده.</p>
                  : !right && <p className="mt-2 text-bad">إجابتك: {q.choices[mine]}</p>}
                <p className="mt-1 text-ok">الإجابة الصح: {q.choices[q.correct]}</p>
                <p className="mt-2 rounded-ui bg-canvas p-2 text-ink-muted">{q.why}</p>
              </Card>
            </li>
          );
        })}
      </ol>
      {passed
        ? <Link to="/app/lessons/d4" className="mt-6 flex h-12 items-center justify-center rounded-ui bg-brand font-semibold text-white">روح للحصة الجاية</Link>
        : <Link to={`/app/quiz/${quiz.id}`} className="mt-6 flex h-12 items-center justify-center rounded-ui bg-brand font-semibold text-white">جرّب تاني</Link>}
      <Link to="/app/courses" className="mt-2 flex h-12 items-center justify-center rounded-ui border border-line bg-surface font-semibold">ارجع للكورس</Link>
    </div>
  );
}
