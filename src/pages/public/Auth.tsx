import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Button, Input, Select } from '../../components/ui';
import { site } from '../../config/site';
import { fieldErrors, loginSchema, signupSchema } from '../../lib/validation';

// Phase 2: forms validate on the device only. Phase 4 connects them to Supabase Auth.

export function Login() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = loginSchema.safeParse(data);
    setErrors(result.success ? {} : fieldErrors(result.error));
    // Demo: any valid input opens the student area.
    if (result.success) navigate('/app');
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-10">
      <h1 className="text-2xl font-bold">أهلًا بيك تاني</h1>
      <p className="mt-1 text-sm text-ink-muted">ادخل عشان تكمّل حصصك.</p>
      <form noValidate onSubmit={submit} className="mt-6 space-y-4">
        <Input name="phone" label="رقم الموبايل" ltr inputMode="numeric" autoComplete="tel" placeholder="01XXXXXXXXX" defaultValue="01012344821" error={errors.phone} />
        <PasswordInput name="password" label="كلمة السر" autoComplete="current-password" defaultValue="demo1234" error={errors.password} />
        <Link to="/reset" className="block text-sm font-semibold text-brand">نسيت كلمة السر؟</Link>
        <Button type="submit" fullWidth>دخول</Button>
      </form>
      <div className="mt-6 flex gap-2 rounded-ui bg-brand-soft p-3 text-sm leading-6">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
        حسابك يشتغل على جهازين بس. لو غيّرت موبايلك كلّم المدرس.
      </div>
      <Link to="/teacher" className="mt-4 block text-center text-sm text-ink-muted underline">دخول المدرس (للعرض)</Link>
      <p className="mt-6 text-center text-sm text-ink-muted">لسه معندكش حساب؟ <Link to="/signup" className="font-semibold text-brand">اعمل حساب</Link></p>
    </div>
  );
}

export function Signup() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = signupSchema.safeParse({ ...Object.fromEntries(form), consent: form.get('consent') === 'on' });
    setErrors(result.success ? {} : fieldErrors(result.error));
    // Demo: a valid form opens the student area.
    if (result.success) navigate('/app');
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-10">
      <h1 className="text-2xl font-bold">اعمل حسابك</h1>
      <p className="mt-1 text-sm text-ink-muted">محتاجين بياناتك الأساسية بس.</p>
      <form noValidate onSubmit={submit} className="mt-6 space-y-4">
        <Input name="fullName" label="الاسم بالكامل" autoComplete="name" error={errors.fullName} />
        <Input name="phone" label="رقم موبايلك" ltr inputMode="numeric" autoComplete="tel" placeholder="01XXXXXXXXX" help="هتدخل بيه." error={errors.phone} />
        <Input name="parentPhone" label="رقم موبايل ولي الأمر" ltr inputMode="numeric" placeholder="01XXXXXXXXX" help="عشان يتابع مستواك." error={errors.parentPhone} />
        <Select name="grade" label="الصف" placeholder="اختار الصف" options={site.grades.map((g) => ({ value: g.id, label: g.label }))} error={errors.grade} />
        <Select name="governorate" label="المحافظة" optional placeholder="اختار" options={governorates.map((g) => ({ value: g, label: g }))} />
        <Input name="school" label="المدرسة" optional autoComplete="organization" />
        <PasswordInput name="password" label="كلمة السر" autoComplete="new-password" help="8 حروف أو أرقام على الأقل." error={errors.password} />
        <div>
          <label className="flex items-start gap-3 text-sm leading-6">
            <input type="checkbox" name="consent" className="mt-1 size-5 shrink-0 accent-[var(--brand)]" aria-invalid={errors.consent ? true : undefined} />
            <span>ولي أمري موافق على التسجيل، وقريت <Link to="/privacy" className="font-semibold text-brand underline">سياسة الخصوصية</Link>.</span>
          </label>
          {errors.consent && <p className="mt-1 text-xs text-bad" role="alert">{errors.consent}</p>}
        </div>
        <Button type="submit" fullWidth>إنشاء الحساب</Button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-muted">عندك حساب؟ <Link to="/login" className="font-semibold text-brand">ادخل</Link></p>
    </div>
  );
}

/** Password field with a show/hide toggle. */
function PasswordInput(props: { name: string; label: string; autoComplete: string; help?: string; error?: string; defaultValue?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? 'text' : 'password'} className="pl-12" />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'اخفي كلمة السر' : 'اظهر كلمة السر'}
        className="absolute left-1.5 top-[30px] rounded-ui p-2 text-ink-muted hover:text-ink"
      >
        {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  );
}

const governorates = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'الغربية', 'المنوفية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح', 'شمال سيناء', 'جنوب سيناء'];
