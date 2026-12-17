import { Link } from 'react-router';
import { Button, Card, Input, useToast } from '../../components/ui';
import { shortName } from '../../config/site';

export function Reset() {
  const toast = useToast();
  return (
    <div className="mx-auto max-w-sm px-4 py-10">
      <h1 className="text-2xl font-bold">نسيت كلمة السر؟</h1>
      <p className="mt-1 text-sm leading-6 text-ink-muted">اكتب رقمك. هنبعت طلب للمدرس يغيّرهالك، لأننا مش بنبعت رسايل SMS عشان التكلفة.</p>
      <div className="mt-6 space-y-4">
        <Input label="رقم الموبايل" ltr inputMode="numeric" placeholder="01XXXXXXXXX" />
        <Button fullWidth onClick={() => toast('الطلب اتبعت للمدرس', 'ok')}>ابعت الطلب</Button>
      </div>
      <Link to="/login" className="mt-6 block text-center text-sm font-semibold text-brand">ارجع للدخول</Link>
    </div>
  );
}

/** Draft privacy notice. Must be reviewed by a lawyer before launch (Law 151 of 2020). */
export function Privacy() {
  const sections = [
    ['بنجمع إيه', 'اسمك، ورقم موبايلك، ورقم ولي أمرك، وصفك، ومحافظتك لو حبيت. ومعاهم الحصص اللي اتفرجت عليها ودرجاتك. مش بنطلب رقم قومي ولا عنوان ولا تاريخ ميلاد.'],
    ['ليه', 'عشان تدخل حسابك، وتتفرج على الحصص اللي اشتركت فيها، والمدرس يتابع مستواك، وولي أمرك يشوف التقرير.'],
    ['مين يشوفها', `${shortName} بس. مش بنبيع بياناتك ولا بنديها لحد.`],
    ['بنحتفظ بيها قد إيه', 'طول ما حسابك شغال. لو الحساب فضل مقفول 18 شهر بنراجعه للمسح، وصور الإيصالات بتتمسح بعد سنة.'],
    ['لو عايز تمسح بياناتك', 'من صفحة حسابي دوس "اطلب مسح حسابي"، أو كلّم المدرس.'],
  ];
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">سياسة الخصوصية</h1>
      <p className="mt-1 text-sm text-ink-muted">نسخة 1 · مسودة</p>
      <Card className="mt-6 divide-y divide-line">
        {sections.map(([h, b]) => (
          <section key={h} className="p-5"><h2 className="font-semibold">{h}</h2><p className="mt-1 leading-7 text-ink-muted">{b}</p></section>
        ))}
      </Card>
    </div>
  );
}
