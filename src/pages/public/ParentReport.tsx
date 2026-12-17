import { Badge, Card } from '../../components/ui';
import { results, student, weakTopics } from '../../demo/data';
import { shortName } from '../../config/site';

/** Read-only report a parent opens from the link the student shares. No account needed. */
export function ParentReport() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <div className="flex items-center justify-between"><span className="font-bold">{shortName}</span><Badge>للقراءة بس</Badge></div>
      <h1 className="mt-4 text-xl font-bold">تقرير {student.name.split(' ').slice(0, 2).join(' ')}</h1>
      <p className="text-sm text-ink-muted">{student.grade} · آخر تحديث النهارده <span className="num">4:30</span> م</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Box label="حصص اتفرج عليها" value="14" of="20" />
        <Box label="متوسط الدرجات" value="82%" />
        <Box label="واجبات اتسلمت" value="7" of="8" />
        <Box label="آخر دخول" value="امبارح" />
      </div>
      <h2 className="mb-2 mt-6 font-semibold">نقط محتاجة متابعة</h2>
      <Card className="divide-y divide-line text-sm">
        {weakTopics.map((w) => <div key={w.topic} className="flex justify-between p-3"><span>{w.topic}</span><span className={w.pct < 50 ? 'text-bad num' : 'text-warn num'}>{w.pct}%</span></div>)}
      </Card>
      <h2 className="mb-2 mt-6 font-semibold">آخر الدرجات</h2>
      <Card className="divide-y divide-line text-sm">
        {results.map((r) => <div key={r.title} className="flex justify-between p-3"><span>{r.title}</span><span className={r.score / r.max < 0.6 ? 'font-semibold text-bad num' : 'font-semibold num'}>{r.score}/{r.max}</span></div>)}
      </Card>
      <p className="mt-6 text-xs leading-5 text-ink-muted">اللينك ده خاص بيك. لو حد تاني وصله، اطلب من ابنك يلغيه من صفحة حسابه.</p>
    </div>
  );
}

function Box({ label, value, of }: { label: string; value: string; of?: string }) {
  return (
    <Card className="p-4">
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold num">{value}{of && <span className="text-sm text-ink-muted"> من {of}</span>}</p>
    </Card>
  );
}
