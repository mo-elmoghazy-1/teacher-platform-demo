import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, ClipboardCheck, Copy, FlaskConical, PlayCircle, RotateCcw, Search, Stethoscope, Trophy, Users, Video, X } from 'lucide-react';
import { Modal, cn, useToast } from '../../components/ui';
import { DnaHelix } from '../../components/fx/DnaHelix';
import { Img } from '../../components/fx/Img';
import { countUp, useReveal } from '../../components/fx/useReveal';
import { site } from '../../config/site';
import { challenge, chapters, course, type Chapter } from '../../demo/data';

const steps = [
  { t: 'اعمل حساب برقم موبايلك', b: 'ورقم ولي أمرك عشان يتابعك. مفيش أي بيانات تانية.' },
  { t: 'ادفع بالطريقة اللي تريحك', b: 'كود من السنتر، أو تحويل وترفع صورة الإيصال من المنصة.' },
  { t: 'ابدأ الحصص وحل الكويز', b: 'بعد كل حصة كويز يوريك غلطت فين والإجابة الصح ليه.' },
];

const faq = [
  { q: 'إزاي أدفع؟', a: `بكود من السنتر، أو تحويل على ${site.payMethods.join(' أو ')}، وترفع صورة الإيصال من صفحة الدفع في حسابك. التيم بيراجع التحويل ويفتح الاشتراك.` },
  { q: 'ولي الأمر يتابع إزاي؟', a: 'من صفحة حسابك تعمل لينك تبعته لولي أمرك، يشوف منه الحصص اللي اتفرجت عليها والدرجات والنقط اللي محتاجة مراجعة، من غير ما يعمل حساب.' },
  { q: 'ألاقي كود الطالب فين؟', a: 'الكود مكتوب على الكارت اللي بتشتريه من السنتر. تكتبه في صفحة "عندي كود" جوه حسابك ويفتح الشهر على طول.' },
  { q: 'أحل الكويز فين؟', a: 'تحت كل حصة على طول. بعد ما تسلّم بتشوف درجتك وكل سؤال غلطت فيه مع الإجابة الصح وشرح صغير.' },
  { q: 'أقدر أتفرج من كام جهاز؟', a: 'من جهازين. لو غيّرت موبايلك كلّم الدعم على واتساب يمسح الجهاز القديم.' },
  { q: 'نسيت كلمة السر، أعمل إيه؟', a: 'من صفحة الدخول دوس "نسيت كلمة السر" وهيوصلك كود على موبايلك.' },
];

const btnPrimary = 'flex h-12 flex-1 items-center justify-center rounded-ui bg-brand font-semibold text-white';

/** Public teacher page: Dr. Rabea, biology for 3rd secondary. */
export function Landing() {
  useReveal();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [free, setFree] = useState<string | null>(null);

  return (
    <div id="top">
      <Hero onFree={() => document.getElementById('free')?.scrollIntoView({ behavior: 'smooth' })} />
      <Stats />
      <Challenge />
      <About />
      <Chapters onOpen={setChapter} />
      <FreeLessons onPlay={setFree} />
      <HowTo />
      <Pricing />
      <Faq />
      <FinalCta />

      <Modal open={!!chapter} onClose={() => setChapter(null)} title={chapter ? `الفصل ${chapter.n}: ${chapter.title}` : ''}
        footer={<Link to="/signup" className={btnPrimary}>اشترك وافتح الفصل</Link>}>
        {chapter && (
          <>
            <Img name={chapter.img.replace('.webp', '')} sizes="(min-width: 520px) 440px, 90vw" className="mb-4 aspect-[16/8] w-full rounded-ui object-cover" />
            <ol className="space-y-2">
              {chapter.topics.map((t, i) => (
                <li key={t} className="flex items-center gap-3 rounded-ui border border-line p-3 text-sm">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white num" style={{ background: chapter.hue }}>{i + 1}</span>
                  <span className="flex-1">{t}</span>
                  {chapter.free === t ? <span className="rounded-full bg-ok-soft px-2 py-0.5 text-xs font-semibold text-ok">مجانية</span> : <span className="text-xs text-ink-muted">حصة + كويز</span>}
                </li>
              ))}
            </ol>
          </>
        )}
      </Modal>

      <Modal open={!!free} onClose={() => setFree(null)} title={free ?? ''}
        footer={<Link to="/signup" className={btnPrimary}>اعمل حساب مجاني وشوفها</Link>}>
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-ui bg-night">
          <Img name="teacher" sizes="(min-width: 520px) 440px, 90vw" className="absolute inset-0 size-full object-cover opacity-40" />
          <PlayCircle className="relative size-14 text-white" aria-hidden />
        </div>
        <p className="mt-3 text-sm leading-7 text-ink-muted">الحصة دي مجانية بالكامل ومعاها كويز. محتاج بس حساب مجاني عشان نحفظ درجتك، ومش هتدفع حاجة.</p>
      </Modal>
    </div>
  );
}

function Hero({ onFree }: { onFree: () => void }) {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 20% 30%, rgba(11,138,163,.42), transparent 70%), radial-gradient(40% 50% at 90% 90%, rgba(31,169,113,.22), transparent 70%)' }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-16 md:pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">
            <span className="size-1.5 rounded-full bg-[#3FD999]" />الصف الثالث الثانوي · {site.batch}
          </span>
          <h1 className="mt-4 text-[36px] leading-[1.2] font-bold md:text-[52px]">
            افهم الأحياء<br /><span className="text-[#5FE0F0]">زي ما بتحصل جوه جسمك</span>
          </h1>
          <p className="mt-4 max-w-md text-lg leading-8 text-white/75">مع {site.teacherName}، {site.title}. اتفرّج على الشرح، وحل الكويز تحت كل حصة، وتابع درجاتك فصل بفصل.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/signup" className="inline-flex h-12 items-center gap-2 rounded-ui bg-[#5FE0F0] px-6 font-bold text-[#06131E] transition-transform hover:-translate-y-0.5">
              اشترك دلوقتي<ArrowLeft className="size-4" aria-hidden />
            </Link>
            <button type="button" onClick={onFree} className="inline-flex h-12 items-center gap-2 rounded-ui border border-white/25 px-5 font-semibold hover:bg-white/10">
              <PlayCircle className="size-5" aria-hidden />جرّب حصة مجانية
            </button>
          </div>
        </div>
        <div className="relative">
          <DnaHelix className="absolute -top-8 -bottom-8 -right-3 z-10 w-24 md:-right-14 md:w-36" />
          <div className="relative overflow-hidden rounded-[22px] ring-1 ring-white/10">
            <Img name="teacher" eager alt={site.teacherName} sizes="(min-width: 768px) 540px, 92vw" className="aspect-[8/9] w-full object-cover object-top md:aspect-[1/1]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06131E]/70 via-transparent to-transparent" />
          </div>
          <div className="floaty absolute -bottom-6 left-4 z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#0E1C26] shadow-xl shadow-black/30">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#E3F3F6] text-[#0B8AA3]"><Stethoscope className="size-5" aria-hidden /></span>
            <span className="text-sm leading-tight"><b className="block">من الطب للفصل</b><span className="text-xs text-[#4A5D68]">طبيب استشاري بيشرح</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { countUp(el, to); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <p ref={ref} className="display text-3xl font-bold num">0</p>;
}

function Stats() {
  const items = [
    { n: chapters.length, t: 'فصول المنهج كله', icon: FlaskConical },
    { n: course.lessonsCount, t: 'حصة مسجلة', icon: Video },
    { n: course.quizzesCount, t: 'امتحان شامل', icon: ClipboardCheck },
  ];
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 px-4 md:grid-cols-4">
        {items.map(({ n, t, icon: Icon }, i) => (
          <div key={t} className="reveal flex items-center gap-3 py-6" style={{ ['--d' as string]: `${i * 80}ms` }}>
            <Icon className="size-6 shrink-0 text-brand" aria-hidden />
            <div><Counter to={n} /><p className="text-sm text-ink-muted">{t}</p></div>
          </div>
        ))}
        <div className="reveal flex items-center gap-3 py-6" style={{ ['--d' as string]: '240ms' }}>
          <Users className="size-6 shrink-0 text-brand" aria-hidden />
          <div><p className="display text-xl font-bold">تقرير أسبوعي</p><p className="text-sm text-ink-muted">لولي الأمر من غير حساب</p></div>
        </div>
      </div>
    </section>
  );
}

/** Three quick questions. Two or more right unlocks a 50% code for the first month. */
function Challenge() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const toast = useToast();
  const q = challenge[i];

  const choose = (k: number) => {
    if (pick !== null) return;
    setPick(k);
    if (k === q.correct) setScore((s) => s + 1);
  };
  const next = () => {
    if (i === challenge.length - 1) setDone(true);
    else { setI(i + 1); setPick(null); }
  };
  const reset = () => { setI(0); setPick(null); setScore(0); setDone(false); };
  const copy = async () => {
    try { await navigator.clipboard.writeText('RABEA50'); toast('اتنسخ الكود', 'ok'); } catch { toast('انسخ الكود بإيدك: RABEA50'); }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pt-14">
      <div className="reveal grid overflow-hidden rounded-[22px] border border-line bg-surface md:grid-cols-[.9fr_1.1fr]">
        <div className="bg-brand p-6 text-white md:p-8">
          <Trophy className="size-8 text-[#FFE08A]" aria-hidden />
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">تحدي الطلاب الجداد</h2>
          <p className="mt-2 leading-7 text-white/85">3 أسئلة سريعة. جاوب صح على 2 منهم وخد خصم 50% على أول شهر.</p>
          <div className="mt-5 flex gap-1.5" aria-hidden>
            {challenge.map((_, k) => <span key={k} className={cn('h-1.5 flex-1 rounded-full transition-colors', k < i || done ? 'bg-white' : k === i ? 'bg-white/70' : 'bg-white/25')} />)}
          </div>
          <p className="mt-2 text-sm text-white/75">{done ? 'خلصت التحدي' : <>سؤال <span className="num">{i + 1}</span> من <span className="num">{challenge.length}</span></>}</p>
        </div>
        <div className="p-5 md:p-8" aria-live="polite">
          {!done ? (
            <div key={i} className="pop">
              <p className="text-lg font-semibold leading-8">{q.q}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.choices.map((c, k) => {
                  const right = pick !== null && k === q.correct;
                  const wrong = pick === k && k !== q.correct;
                  return (
                    <button key={c} type="button" onClick={() => choose(k)} disabled={pick !== null}
                      className={cn('flex min-h-12 items-center justify-between gap-2 rounded-ui border px-4 py-2 text-right font-medium transition-colors',
                        right ? 'border-ok bg-ok-soft text-ok' : wrong ? 'shake border-bad bg-bad-soft text-bad' : 'border-line enabled:hover:border-brand enabled:hover:bg-brand-soft',
                        pick !== null && !right && !wrong && 'opacity-60')}>
                      {c}{right && <Check className="size-5 shrink-0" aria-hidden />}{wrong && <X className="size-5 shrink-0" aria-hidden />}
                    </button>
                  );
                })}
              </div>
              {pick !== null && (
                <div className="pop mt-4 flex flex-wrap items-center justify-between gap-3 rounded-ui bg-canvas p-3 text-sm leading-6">
                  <p className="min-w-0 flex-1 basis-60"><b className={pick === q.correct ? 'text-ok' : 'text-bad'}>{pick === q.correct ? 'برافو! ' : 'قربت. '}</b>{q.why}</p>
                  <button type="button" onClick={next} className="inline-flex h-10 items-center gap-1 rounded-ui bg-brand px-4 font-semibold text-white">{i === challenge.length - 1 ? 'شوف النتيجة' : 'اللي بعده'}<ChevronLeft className="size-4" aria-hidden /></button>
                </div>
              )}
            </div>
          ) : (
            <div className="pop text-center">
              <p className="display text-5xl font-bold num">{score}<span className="text-2xl text-ink-muted">/{challenge.length}</span></p>
              {score >= 2 ? (
                <>
                  <p className="mt-2 font-semibold text-ok">كسبت الخصم! استخدم الكود ده لما تشترك.</p>
                  <div className="mx-auto mt-4 flex max-w-xs items-center justify-between rounded-ui border-2 border-dashed border-brand bg-brand-soft px-4 py-3">
                    <span className="ltr display text-xl font-bold tracking-wider text-brand">RABEA50</span>
                    <button type="button" onClick={copy} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Copy className="size-4" aria-hidden />انسخ</button>
                  </div>
                  <Link to="/signup" className="mt-4 inline-flex h-12 items-center rounded-ui bg-brand px-6 font-semibold text-white">اشترك بالخصم</Link>
                </>
              ) : (
                <>
                  <p className="mt-2 text-ink-muted">محتاج 2 صح عشان الخصم. الأسئلة كلها من المنهج وشرحها في الحصص المجانية.</p>
                  <button type="button" onClick={reset} className="mt-4 inline-flex h-12 items-center gap-2 rounded-ui border border-line px-5 font-semibold"><RotateCcw className="size-4" aria-hidden />جرّب تاني</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function About() {
  const points = ['بيربط كل درس باللي بيحصل في جسمك فعلًا، فالمعلومة بتثبت.', 'كويز بعد كل حصة يوريك غلطك والإجابة الصح ليه.', 'ولي أمرك بيتابع درجاتك من لينك من غير حساب.'];
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-16 md:grid-cols-2">
      <div className="reveal relative">
        <Img name="course-cover" alt={`كورس أحياء تالتة ثانوي مع ${site.teacherName}`} sizes="(min-width: 768px) 560px, 92vw" className="h-auto w-full rounded-[20px]" />
        <span className="absolute -top-3 left-4 rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">{site.batch}</span>
      </div>
      <div className="reveal" style={{ ['--d' as string]: '100ms' }}>
        <h2 className="text-3xl font-bold md:text-4xl">من الطب لتدريس الأحياء</h2>
        <p className="mt-3 text-lg leading-8 text-ink-muted">{site.teacherName} {site.title}. في حصصه بيقرّب المسافة بين اللي بتقراه في الكتاب واللي بيحصل جوه جسمك.</p>
        <ul className="mt-5 space-y-3">
          {points.map((p) => <li key={p} className="flex gap-3 leading-7"><span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok"><Check className="size-4" aria-hidden /></span>{p}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Chapters({ onOpen }: { onOpen: (c: Chapter) => void }) {
  const row = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState('');
  const hits = useMemo(() => {
    const s = q.trim();
    if (!s) return [];
    return chapters.flatMap((c) => [c.title, ...c.topics].filter((t) => t.includes(s)).map((t) => ({ t, c })));
  }, [q]);
  // RTL: scrolling "forward" means a negative scrollLeft.
  const slide = (dir: 1 | -1) => row.current?.scrollBy({ left: -dir * row.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="chapters" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">فصول المنهج</h2>
          <p className="mt-1 text-ink-muted">7 فصول، كل فصل حصصه وكويزاته. دوس على أي فصل تشوف دروسه.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => slide(-1)} aria-label="الفصول اللي قبل" className="flex size-11 items-center justify-center rounded-full border border-line bg-surface hover:border-brand"><ChevronRight className="size-5" /></button>
          <button type="button" onClick={() => slide(1)} aria-label="الفصول اللي بعد" className="flex size-11 items-center justify-center rounded-full border border-line bg-surface hover:border-brand"><ChevronLeft className="size-5" /></button>
        </div>
      </div>

      <div className="relative z-20 mt-5 max-w-lg">
        <Search className="pointer-events-none absolute right-3 top-3.5 size-5 text-ink-muted" aria-hidden />
        <label htmlFor="lesson-search" className="sr-only">دوّر على درس</label>
        <input id="lesson-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="دوّر على درس: الإنسولين، تضاعف DNA، المفاصل..."
          className="h-12 w-full rounded-ui border border-line bg-surface pr-11 pl-3 text-base text-ink outline-none focus:border-brand" />
        {q.trim() && (
          <div className="absolute inset-x-0 top-14 max-h-72 overflow-auto rounded-ui border border-line bg-surface shadow-xl">
            {hits.length ? hits.map(({ t, c }) => (
              <button key={c.n + t} type="button" onClick={() => { onOpen(c); setQ(''); }} className="flex w-full items-center justify-between gap-2 border-b border-line px-4 py-3 text-right last:border-0 hover:bg-brand-soft">
                <span className="font-medium">{t}</span><span className="shrink-0 text-xs text-ink-muted">الفصل <span className="num">{c.n}</span></span>
              </button>
            )) : <p className="px-4 py-3 text-sm text-ink-muted">مفيش درس بالاسم ده. جرّب كلمة تانية زي "هرمون" أو "المناعة".</p>}
          </div>
        )}
      </div>

      <div ref={row} className="snap-row mt-6" tabIndex={0} aria-label="فصول المنهج"
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') slide(1); if (e.key === 'ArrowRight') slide(-1); }}>
        {chapters.map((c) => (
          <button key={c.n} type="button" onClick={() => onOpen(c)}
            className="group overflow-hidden rounded-[18px] border border-line bg-surface text-right transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10">
            <div className="relative overflow-hidden">
              <Img name={c.img.replace('.webp', '')} sizes="(min-width: 900px) 270px, 240px" className="aspect-[16/10] w-full object-cover group-hover:scale-105" />
              <span className="absolute top-3 right-3 rounded-full px-2.5 py-1 text-xs font-bold text-white" style={{ background: c.hue }}>الفصل <span className="num">{c.n}</span></span>
            </div>
            <div className="p-4">
              <p className="display min-h-14 text-lg leading-snug font-bold">{c.title}</p>
              <div className="mt-2 flex items-center justify-between text-sm text-ink-muted">
                <span><span className="num">{c.topics.length}</span> دروس</span>
                {c.free && <span className="rounded-full bg-ok-soft px-2 py-0.5 text-xs font-semibold text-ok">فيه حصة مجانية</span>}
              </div>
              <span className="mt-3 block h-1 w-1/3 rounded-full transition-all duration-500 group-hover:w-full" style={{ background: c.hue }} />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function FreeLessons({ onPlay }: { onPlay: (t: string) => void }) {
  const free = chapters.filter((c) => c.free);
  return (
    <section id="free" className="mt-20 scroll-mt-16 bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="reveal text-3xl font-bold md:text-4xl">حصص مجانية تجرّب بيها</h2>
        <p className="reveal mt-1 text-ink-muted">حصة كاملة بالكويز بتاعها. محتاج حساب مجاني بس، مفيش دفع.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {free.map((c, i) => (
            <button key={c.n} type="button" onClick={() => onPlay(c.free!)} className="reveal group relative overflow-hidden rounded-[20px] text-right text-white" style={{ ['--d' as string]: `${i * 100}ms` }}>
              <Img name={c.img.replace('.webp', '')} sizes="(min-width: 768px) 560px, 92vw" className="aspect-[16/9] w-full object-cover group-hover:scale-105 md:aspect-[16/8]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06131E] via-[#06131E]/40 to-transparent" />
              <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-transform group-hover:scale-110"><PlayCircle className="size-9" aria-hidden /></span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div><p className="text-xs text-white/75">الفصل <span className="num">{c.n}</span> · {c.title}</p><p className="display text-xl font-bold">{c.free}</p></div>
                <span className="shrink-0 rounded-full bg-[#3FD999] px-3 py-1 text-xs font-bold text-[#06131E]">مجانية</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowTo() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16">
      <h2 className="reveal text-3xl font-bold md:text-4xl">تبدأ إزاي؟</h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.t} className="reveal rounded-[18px] border border-line bg-surface p-5" style={{ ['--d' as string]: `${i * 120}ms` }}>
            <span className="display flex size-11 items-center justify-center rounded-full bg-brand text-lg font-bold text-white num">{i + 1}</span>
            <p className="mt-3 text-lg font-bold">{s.t}</p>
            <p className="mt-1 leading-7 text-ink-muted">{s.b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Pricing() {
  const plans = [
    { name: 'حصة واحدة', price: site.lessonPrice, note: 'حصة والكويز بتاعها، متاحة 14 يوم' },
    { name: 'الشهر', price: site.monthlyPrice, note: 'كل حصص الشهر والواجبات والامتحانات', best: true },
    { name: 'الترم كامل', price: site.termPrice, note: 'من أول المنهج لآخر الترم بسعر أقل' },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20">
      <div className="reveal">
        <h2 className="text-3xl font-bold md:text-4xl">اشتراك أحياء تالتة ثانوي</h2>
        <p className="mt-1 text-ink-muted">اختار اللي يناسبك. الأسعار دي للعرض لحد ما المدرس يأكدها.</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {plans.map((p, i) => (
          <div key={p.name} className={cn('reveal relative rounded-[20px] border p-6', p.best ? 'border-brand bg-brand text-white shadow-xl shadow-brand/20' : 'border-line bg-surface')} style={{ ['--d' as string]: `${i * 90}ms` }}>
            {p.best && <span className="absolute -top-3 right-5 rounded-full bg-[#FFE08A] px-3 py-1 text-xs font-bold text-[#06131E]">الأكتر اختيارًا</span>}
            <p className="font-semibold">{p.name}</p>
            <p className="display mt-2 text-4xl font-bold"><span className="num">{p.price}</span> <span className="text-lg font-semibold opacity-75">جنيه</span></p>
            <p className={cn('mt-2 text-sm leading-6', p.best ? 'text-white/85' : 'text-ink-muted')}>{p.note}</p>
            <Link to="/signup" className={cn('mt-5 flex h-12 items-center justify-center rounded-ui font-semibold', p.best ? 'bg-white text-[#0B8AA3]' : 'border border-line hover:border-brand')}>اشترك</Link>
          </div>
        ))}
      </div>
      <div className="reveal mt-5 flex flex-wrap items-center gap-2 rounded-[18px] border border-line bg-surface p-4">
        <span className="me-2 text-sm font-semibold">تدفع بـ</span>
        {[...site.payMethods, 'كود من السنتر'].map((m) => <span key={m} className="rounded-full bg-canvas px-3 py-1.5 text-sm font-medium">{m}</span>)}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 pt-20">
      <h2 className="reveal text-3xl font-bold md:text-4xl">أسئلة بتتكرر</h2>
      <div className="mt-5 space-y-2">
        {faq.map((f) => (
          <details key={f.q} className="reveal group rounded-[16px] border border-line bg-surface p-4 open:border-brand/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
              {f.q}<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-2 leading-7 text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="reveal relative overflow-hidden rounded-[24px] bg-night p-8 text-white md:p-12">
        <DnaHelix className="absolute inset-y-0 left-4 w-20 opacity-60 md:left-16 md:w-32" />
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold md:text-4xl">جاهز تبدأ أحياء تالتة صح؟</h2>
          <p className="mt-3 leading-8 text-white/75">اعمل حسابك في دقيقة، وابدأ بالحصص المجانية قبل ما تدفع أي حاجة.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/signup" className="inline-flex h-12 items-center rounded-ui bg-[#5FE0F0] px-6 font-bold text-[#06131E]">اعمل حساب مجاني</Link>
            <Link to="/parent/demo" className="inline-flex h-12 items-center rounded-ui border border-white/25 px-5 font-semibold hover:bg-white/10">شوف تقرير ولي الأمر</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
