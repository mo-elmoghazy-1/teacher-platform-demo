import { Link } from 'react-router';
import { ClipboardCheck, MessageCircle, PlayCircle, Users, Video } from 'lucide-react';
import { Card } from '../../components/ui';
import { shortName, site } from '../../config/site';

const steps = ['اعمل حساب برقم موبايلك', 'اشتري كود أو حوّل بإنستا باي', 'ابدأ الحصص والامتحانات'];

const faq = [
  { q: 'إزاي أدفع؟', a: 'بكود من السنتر أو المكتبة، أو تحويل إنستا باي أو فودافون كاش وترفع صورة الإيصال، والمدرس يفعّل اشتراكك.' },
  { q: 'أقدر أتفرج من كام جهاز؟', a: 'من جهازين بس. لو غيّرت موبايلك كلّم المدرس يمسح الجهاز القديم.' },
  { q: 'الحصة متاحة لحد إمتى؟', a: 'طول مدة اشتراكك. مدة كل اشتراك مكتوبة جنبه.' },
  { q: 'ولي الأمر يتابع إزاي؟', a: 'من صفحة حسابك تعمل لينك تبعته لولي أمرك، يشوف منه الحضور والدرجات من غير ما يعمل حساب.' },
];

/** Public teacher page. Content comes from config/teacher.json. */
export function Landing() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:py-16">
        <div>
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{site.subject} · ثانوية عامة</span>
          <h1 className="mt-3 text-[30px] font-bold leading-[1.35] md:text-4xl">{site.subject} ثانوية عامة، مشروحة خطوة بخطوة</h1>
          <p className="mt-3 text-lg leading-8 text-ink-muted">شرح، وواجب، وامتحان بعد كل درس، وتقرير لولي الأمر.</p>
          <div className="mt-6 grid gap-2 sm:flex">
            <Link to="/signup" className="inline-flex h-12 items-center justify-center rounded-ui bg-brand px-6 font-semibold text-white hover:bg-brand-strong">اشترك دلوقتي</Link>
            <a href="#free" className="inline-flex h-12 items-center justify-center gap-2 rounded-ui border border-line bg-surface px-6 font-semibold">
              <PlayCircle className="size-5" aria-hidden />شوف حصة مجانية
            </a>
          </div>
        </div>
        {/* Teacher photo goes here once the owner sends it (config/teacher.json -> photo). */}
        <div className="flex aspect-[4/3] items-end rounded-card bg-line/80 p-4">
          <div className="rounded-ui bg-surface/95 px-3 py-2 text-sm">
            <b>{shortName}</b>
            <div className="text-xs text-ink-muted">مدرس {site.subject}</div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2 md:gap-4">
        <Fact icon={<Video className="size-5" />} title="حصص مسجلة" body="تتفرج في أي وقت" />
        <Fact icon={<ClipboardCheck className="size-5" />} title="امتحان" body="بعد كل درس" />
        <Fact icon={<Users className="size-5" />} title="تقرير" body="لولي الأمر" />
      </section>

      <section className="mt-12">
        <h2 className="mb-3 text-xl font-semibold">إزاي تبدأ</h2>
        <ol className="grid gap-2 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s}>
              <Card className="flex items-center gap-3 p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft font-bold text-brand num">{i + 1}</span>
                {s}
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section id="free" className="mt-12 scroll-mt-20">
        <h2 className="mb-3 text-xl font-semibold">حصة مجانية</h2>
        <Card className="overflow-hidden md:max-w-md">
          <div className="flex aspect-video items-center justify-center bg-ink">
            <PlayCircle className="size-12 text-white/90" aria-hidden />
          </div>
          <div className="p-4">
            <p className="font-semibold">حصة تجريبية</p>
            <p className="text-sm text-ink-muted">اعمل حساب مجاني وشوفها كاملة.</p>
          </div>
        </Card>
      </section>

      <section className="mt-12">
        <h2 className="mb-3 text-xl font-semibold">الأسعار</h2>
        <div className="grid gap-2 md:grid-cols-3">
          {site.grades.map((g) => (
            <Card key={g.id} className="flex items-center justify-between p-4">
              <div>
                <p className="font-semibold">{g.label}</p>
                <p className="text-xs text-ink-muted">الشهر كامل: حصص + واجبات + امتحانات</p>
              </div>
              <p className="font-bold text-brand num">{site.monthlyPrice} ج</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-12 pb-16">
        <h2 className="mb-3 text-xl font-semibold">أسئلة بتتسأل كتير</h2>
        <div className="space-y-2">
          {faq.map((f) => (
            <details key={f.q} className="group rounded-card border border-line bg-surface p-4">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-sm leading-7 text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
        {/* WhatsApp number comes from settings in phase 8. */}
        <a href="#" className="mt-6 inline-flex h-12 items-center gap-2 rounded-ui border border-line bg-surface px-5 font-semibold">
          <MessageCircle className="size-5" aria-hidden />كلّمنا على واتساب
        </a>
      </section>
    </div>
  );
}

function Fact({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <Card className="p-3 md:p-5">
      <span className="text-brand">{icon}</span>
      <p className="mt-2 font-bold">{title}</p>
      <p className="text-xs text-ink-muted">{body}</p>
    </Card>
  );
}
