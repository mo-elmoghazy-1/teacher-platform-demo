/**
 * Fake data for the client demo. Nothing here is real and nothing is saved.
 * From phase 3 on, these shapes come from Supabase instead.
 */

export type LessonState = 'done' | 'now' | 'locked' | 'free' | 'open';

export interface Lesson { id: string; n: number; title: string; minutes: number; state: LessonState; watched: number; score?: string; lockReason?: string }
export interface Month { id: string; name: string; price: number; owned: boolean; lessons: Lesson[] }

export const student = { name: 'يوسف محمد عبد الله', first: 'يوسف', phoneMasked: '0101 *** 4821', grade: 'تالتة ثانوي', session: 'K7Q2' };

export const course = {
  id: 'bio-3',
  title: 'أحياء تالتة ثانوي',
  lessonsCount: 26,
  quizzesCount: 9,
  progress: 45,
  months: [
    {
      id: 'oct', name: 'أكتوبر', price: 250, owned: true,
      lessons: [
        { id: 'o1', n: 1, title: 'الدعامة في النبات', minutes: 46, state: 'done', watched: 100, score: '9/10' },
        { id: 'o2', n: 2, title: 'الهيكل العظمي والمفاصل', minutes: 55, state: 'done', watched: 100, score: '8/10' },
      ],
    },
    {
      id: 'nov', name: 'نوفمبر', price: 250, owned: true,
      lessons: [
        { id: 'n1', n: 1, title: 'العضلات وآلية الانقباض', minutes: 52, state: 'done', watched: 100, score: '10/10' },
        { id: 'n2', n: 2, title: 'الهرمونات في النبات', minutes: 41, state: 'done', watched: 100, score: '7/10' },
      ],
    },
    {
      id: 'dec', name: 'ديسمبر', price: 250, owned: true,
      lessons: [
        { id: 'd1', n: 1, title: 'الغدة النخامية', minutes: 48, state: 'done', watched: 100, score: '9/10' },
        { id: 'd2', n: 2, title: 'الدرقية وجارات الدرقية', minutes: 50, state: 'done', watched: 100, score: '8/10' },
        { id: 'd3', n: 3, title: 'البنكرياس والغدة الكظرية', minutes: 54, state: 'now', watched: 40 },
        { id: 'd4', n: 4, title: 'التنظيم الهرموني والتغذية الراجعة', minutes: 58, state: 'locked', watched: 0, lockReason: 'لازم تنجح في امتحان الحصة 3 الأول' },
        { id: 'd5', n: 5, title: 'مراجعة الفصل التاني', minutes: 40, state: 'free', watched: 0 },
      ],
    },
    { id: 'jan', name: 'يناير', price: 250, owned: false, lessons: [] },
  ] satisfies Month[],
};

export const allLessons = course.months.flatMap((m) => m.lessons.map((l) => ({ ...l, month: m.name })));

/** The 7 chapters of the curriculum, shown on the teacher's public page. */
export interface Chapter { n: number; title: string; img: string; hue: string; topics: string[]; free?: string }
export const chapters: Chapter[] = [
  { n: 1, title: 'الدعامة والحركة', img: 'ch1.webp', hue: '#3E7CB1', topics: ['الدعامة في النبات', 'الهيكل العظمي', 'المفاصل', 'العضلات وآلية الانقباض'], free: 'الدعامة في النبات' },
  { n: 2, title: 'التنسيق الهرموني', img: 'ch2.webp', hue: '#C2410C', topics: ['الهرمونات في النبات', 'الغدة النخامية', 'الدرقية وجارات الدرقية', 'البنكرياس والغدة الكظرية', 'التغذية الراجعة'], free: 'الغدة النخامية' },
  { n: 3, title: 'التكاثر', img: 'ch3.webp', hue: '#BE185D', topics: ['التكاثر اللاجنسي', 'التكاثر في النبات الزهري', 'الجهاز التناسلي في الإنسان', 'الإخصاب ومراحل الحمل'] },
  { n: 4, title: 'المناعة', img: 'ch4.webp', hue: '#B91C1C', topics: ['المناعة الطبيعية', 'الخلايا الليمفاوية', 'المناعة المكتسبة', 'اضطرابات الجهاز المناعي'] },
  { n: 5, title: 'الحمض النووي DNA', img: 'ch5.webp', hue: '#1D4ED8', topics: ['DNA المادة الوراثية', 'تركيب DNA', 'تضاعف DNA'] },
  { n: 6, title: 'الأحماض النووية وتخليق البروتين', img: 'ch6.webp', hue: '#7C3AED', topics: ['أنواع RNA', 'النسخ', 'الترجمة', 'الطفرات'] },
  { n: 7, title: 'الأحياء وعلوم الأرض', img: 'ch7.webp', hue: '#0F766E', topics: ['السجل الحفري', 'عمر الحفريات', 'الانقراض'] },
];

export interface QuizQ { q: string; choices: string[]; correct: number; why: string }
export const quiz: { id: string; title: string; minutes: number; attempts: number; questions: QuizQ[] } = {
  id: 'q-d3',
  title: 'امتحان الحصة 3',
  minutes: 15,
  attempts: 2,
  questions: [
    { q: 'هرمون الإنسولين بتفرزه خلايا:', choices: ['ألفا في جزر لانجرهانز', 'بيتا في جزر لانجرهانز', 'قشرة الغدة الكظرية', 'نخاع الغدة الكظرية'], correct: 1, why: 'خلايا بيتا بتفرز الإنسولين اللي بيقلل سكر الدم، وخلايا ألفا بتفرز الجلوكاجون.' },
    { q: 'الأدرينالين بيتفرز من:', choices: ['قشرة الكظرية', 'نخاع الكظرية', 'الغدة الدرقية', 'الفص الخلفي للنخامية'], correct: 1, why: 'نخاع الكظرية بيفرز الأدرينالين والنورأدرينالين وقت الطوارئ.' },
    { q: 'نقص إفراز الإنسولين بيسبب:', choices: ['البول السكري', 'الجويتر', 'العملقة', 'مرض أديسون'], correct: 0, why: 'من غير إنسولين كفاية الجلوكوز بيفضل عالي في الدم ويظهر في البول.' },
    { q: 'الكورتيزون من هرمونات:', choices: ['البنكرياس', 'قشرة الكظرية', 'الغدة الصنوبرية', 'الغدة الدرقية'], correct: 1, why: 'قشرة الكظرية بتفرز الكورتيزون والألدوستيرون والهرمونات الجنسية.' },
    { q: 'صح ولا غلط: الجلوكاجون بيرفع نسبة السكر في الدم.', choices: ['صح', 'غلط'], correct: 0, why: 'الجلوكاجون بيحوّل الجليكوجين في الكبد لجلوكوز فيرفع السكر.' },
  ],
};

/** Discount challenge for new students on the public page. */
export const challenge: QuizQ[] = [
  { q: 'أكبر غدة صماء في جسم الإنسان:', choices: ['النخامية', 'الدرقية', 'الكظرية', 'البنكرياس'], correct: 1, why: 'الدرقية أكبر غدة صماء خالصة، والبنكرياس غدة مختلطة.' },
  { q: 'الوحدة البنائية للعضلة الهيكلية اللي بتنقبض هي:', choices: ['الساركومير', 'النيفرون', 'الأكسون', 'الميتوكوندريا'], correct: 0, why: 'الساركومير هو المسافة بين خطين Z، وبيقصر وقت الانقباض.' },
  { q: 'القاعدة النيتروجينية اللي موجودة في RNA بس:', choices: ['الأدينين', 'الثايمين', 'اليوراسيل', 'الجوانين'], correct: 2, why: 'اليوراسيل بياخد مكان الثايمين في RNA.' },
];

export const upcoming = [
  { title: 'امتحان الحصة 3', when: 'الخميس 19 ديسمبر · 8:00 م', badge: 'بعد يومين', tone: 'warn' as const },
  { title: 'امتحان الفصل التاني', when: 'السبت 28 ديسمبر', badge: 'بعد 11 يوم', tone: 'neutral' as const },
];

export const announcements = [
  { title: 'تغيير ميعاد المراجعة', body: 'مراجعة التنسيق الهرموني يوم الجمعة الساعة 6 بدل 8. الواجب لازم يتحل قبلها.', when: 'امبارح', to: 'تالتة' },
  { title: 'أكواد يناير نزلت', body: 'تقدر تشتري كود شهر يناير من السنتر أو تحوّل وترفع الإيصال.', when: '12 ديسمبر', to: 'الكل' },
];

export const results = [
  { title: 'امتحان الحصة 2', date: '14 ديسمبر', score: 8, max: 10, kind: 'quiz' },
  { title: 'واجب الحصة 2', date: '14 ديسمبر', score: 4, max: 10, kind: 'homework' },
  { title: 'امتحان الحصة 1', date: '10 ديسمبر', score: 9, max: 10, kind: 'quiz' },
  { title: 'امتحان الفصل الأول', date: '30 نوفمبر', score: 34, max: 40, kind: 'quiz' },
  { title: 'واجب الحصة 1', date: '9 ديسمبر', score: 10, max: 10, kind: 'homework' },
] as const;

export const chart = [70, 90, 60, 85, 95, 80];

export const weakTopics = [
  { topic: 'هرمونات قشرة الكظرية', pct: 45 },
  { topic: 'التغذية الراجعة', pct: 60 },
  { topic: 'آلية انقباض العضلة', pct: 68 },
];

export const devices = [
  { name: 'Samsung A54 · Chrome', last: 'الجهاز ده · شغال دلوقتي', current: true },
  { name: 'Windows · Edge', last: 'آخر مرة: 12 ديسمبر', current: false },
];

export const payRequests = [
  { item: 'يناير', amount: 250, status: 'pending' as const },
  { item: 'ديسمبر', amount: 250, status: 'approved' as const },
  { item: 'نوفمبر', amount: 250, status: 'rejected' as const, reason: 'الإيصال مش واضح' },
];

// ---------- Teacher side ----------

export const stats = { students: 214, newThisMonth: 18, revenue: 38400, pending: 7, watchingNow: 23 };

export const topLessons = [
  { title: '3. البنكرياس والكظرية', views: 186, avgWatch: 78, pass: 71 },
  { title: '2. الدرقية وجارات الدرقية', views: 171, avgWatch: 84, pass: 82 },
  { title: '4. التغذية الراجعة', views: 92, avgWatch: 55, pass: 48 },
];

export const revenueByMonth = [
  { m: 'سبتمبر', v: 21000 }, { m: 'أكتوبر', v: 29800 }, { m: 'نوفمبر', v: 34600 }, { m: 'ديسمبر', v: 38400 },
];

export const alerts = [
  { icon: 'warn', text: 'طالب فتح 9 حصص في ساعة من 4 أماكن مختلفة' },
  { icon: 'device', text: '3 طلبات تغيير جهاز' },
  { icon: 'clock', text: 'دفعة أكواد "سنتر ربيع" بتخلص بعد 5 أيام' },
];

export interface PaymentReq { id: string; name: string; phone: string; item: string; amount: number; method: string; ref: string; ago: string }
export const paymentQueue: PaymentReq[] = [
  { id: 'p1', name: 'يوسف محمد عبد الله', phone: '0101 *** 4821', item: 'شهر يناير — تالتة', amount: 250, method: 'إنستا باي', ref: 'IP-58201933', ago: 'من ساعتين' },
  { id: 'p2', name: 'مريم أشرف', phone: '0112 *** 0937', item: 'شهر يناير — تالتة', amount: 250, method: 'فودافون كاش', ref: '0109XXXX512', ago: 'من 3 ساعات' },
  { id: 'p3', name: 'عمر خالد', phone: '0128 *** 5512', item: 'الحصة 6 — تانية', amount: 60, method: 'إنستا باي', ref: 'IP-58199102', ago: 'امبارح' },
  { id: 'p4', name: 'سلمى حسن', phone: '0155 *** 3310', item: 'شهر يناير — تالتة', amount: 250, method: 'فودافون كاش', ref: '0100XXXX877', ago: 'امبارح' },
];

export interface StudentRow { id: string; name: string; phone: string; grade: string; sub: string; subWarn?: boolean; last: string; avg: number; devices: number; status: 'active' | 'none' | 'blocked' }
export const students: StudentRow[] = [
  { id: 's1', name: 'يوسف محمد عبد الله', phone: '0101 *** 4821', grade: 'تالتة', sub: 'ديسمبر · لحد 31/12', last: 'امبارح', avg: 82, devices: 2, status: 'active' },
  { id: 's2', name: 'مريم أشرف', phone: '0112 *** 0937', grade: 'تالتة', sub: 'ديسمبر · لحد 31/12', last: 'النهارده', avg: 91, devices: 1, status: 'active' },
  { id: 's3', name: 'عمر خالد', phone: '0128 *** 5512', grade: 'تانية', sub: 'خلص 30/11', subWarn: true, last: 'من 18 يوم', avg: 64, devices: 2, status: 'none' },
  { id: 's4', name: 'أحمد سمير', phone: '0100 *** 2281', grade: 'تالتة', sub: 'ديسمبر · لحد 31/12', last: 'من 3 أيام', avg: 70, devices: 2, status: 'blocked' },
  { id: 's5', name: 'سلمى حسن', phone: '0155 *** 3310', grade: 'تالتة', sub: 'ديسمبر · لحد 31/12', last: 'النهارده', avg: 88, devices: 1, status: 'active' },
  { id: 's6', name: 'محمود طارق', phone: '0114 *** 7720', grade: 'أولى', sub: 'ديسمبر · لحد 31/12', last: 'امبارح', avg: 76, devices: 2, status: 'active' },
];

export const codeBatches = [
  { id: 'b1', label: 'سنتر ربيع — يناير', scope: 'يناير · تالتة', used: 0, total: 150, ends: '31 يناير', endsWarn: false },
  { id: 'b2', label: 'مكتبة النور — ديسمبر', scope: 'ديسمبر · تالتة', used: 84, total: 100, ends: '22 ديسمبر', endsWarn: true },
  { id: 'b3', label: 'سنتر ربيع — ديسمبر', scope: 'ديسمبر · تالتة', used: 150, total: 150, ends: 'خلصت', endsWarn: false },
];

export const audit = [
  { at: '17/12 · 14:22', action: 'قبول تحويل', tone: 'ok' as const, target: 'يوسف محمد', details: 'يناير · 250 ج' },
  { at: '17/12 · 11:05', action: 'عمل أكواد', tone: 'brand' as const, target: 'سنتر ربيع — يناير', details: '150 كود' },
  { at: '16/12 · 21:40', action: 'مسح أجهزة', tone: 'warn' as const, target: 'مريم أشرف', details: 'طلبت تغيير موبايل' },
  { at: '16/12 · 19:12', action: 'رفض تحويل', tone: 'bad' as const, target: 'عمر خالد', details: 'الإيصال مش واضح' },
  { at: '16/12 · 09:30', action: 'تعديل حصة', tone: 'neutral' as const, target: '6. التكاثر اللاجنسي', details: 'غيّر رقم الفيديو' },
];

/** Demo-only: a random-looking code, same alphabet as the real one (no 0 O 1 I L). */
export function demoCode(): string {
  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const pick = () => abc[Math.floor(Math.random() * abc.length)];
  return Array.from({ length: 3 }, () => Array.from({ length: 4 }, pick).join('')).join('-');
}
