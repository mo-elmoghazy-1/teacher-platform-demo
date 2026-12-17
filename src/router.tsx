import { createBrowserRouter } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { FocusLayout, StudentLayout } from './layouts/StudentLayout';
import { Landing } from './pages/public/Landing';
import { Login, Signup } from './pages/public/Auth';
import { NotFound, Placeholder } from './pages/Placeholder';
import { Skeleton } from './components/ui';

/*
 * Route map. Access rules (logged in, student vs teacher) are added in phase 4;
 * today every page opens so the owner can click through the skeleton.
 * The teacher area and the /ui gallery are lazy-loaded so students' phones
 * never download that code.
 */
export const router = createBrowserRouter([
  {
    Component: PublicLayout,
    children: [
      { path: '/', Component: Landing },
      { path: '/login', Component: Login },
      { path: '/signup', Component: Signup },
      { path: '/reset', element: <Pad><Placeholder title="نسيت كلمة السر" phase={4} /></Pad> },
      { path: '/privacy', element: <Pad><Placeholder title="سياسة الخصوصية" phase={4} note="هتتكتب بالعربي ومعاها رقم نسخة، وكل موافقة بتتسجل بالنسخة بتاعتها." /></Pad> },
      { path: '/parent/:token', element: <Pad><Placeholder title="تقرير ولي الأمر" phase={7} /></Pad> },
    ],
  },
  {
    path: '/app',
    Component: StudentLayout,
    children: [
      { index: true, element: <Placeholder title="الرئيسية" phase={5} /> },
      { path: 'courses', element: <Placeholder title="كورساتي" phase={5} /> },
      { path: 'courses/:courseId', element: <Placeholder title="صفحة الكورس" phase={5} /> },
      { path: 'lessons/:lessonId', element: <Placeholder title="صفحة الحصة" phase={5} /> },
      { path: 'redeem', element: <Placeholder title="تفعيل كود" phase={6} /> },
      { path: 'pay', element: <Placeholder title="الدفع بالتحويل" phase={6} /> },
      { path: 'results', element: <Placeholder title="نتايجي" phase={7} /> },
      { path: 'me', element: <Placeholder title="حسابي" phase={4} /> },
    ],
  },
  {
    path: '/app/quiz/:quizId',
    Component: FocusLayout,
    children: [{ index: true, element: <div className="p-4"><Placeholder title="الامتحان" phase={7} /></div> }],
  },
  {
    path: '/teacher',
    HydrateFallback: PageLoading,
    lazy: { Component: async () => (await import('./layouts/TeacherLayout')).TeacherLayout },
    children: [
      { index: true, element: <Placeholder title="نظرة عامة" phase={8} /> },
      { path: 'courses', element: <Placeholder title="الكورسات" phase={5} /> },
      { path: 'codes', element: <Placeholder title="الأكواد" phase={6} /> },
      { path: 'payments', element: <Placeholder title="التحويلات" phase={6} /> },
      { path: 'students', element: <Placeholder title="الطلبة" phase={8} /> },
      { path: 'students/:studentId', element: <Placeholder title="تفاصيل طالب" phase={8} /> },
      { path: 'quizzes', element: <Placeholder title="الامتحانات" phase={7} /> },
      { path: 'news', element: <Placeholder title="الإعلانات" phase={8} /> },
      { path: 'audit', element: <Placeholder title="سجل العمليات" phase={8} /> },
      { path: 'settings', element: <Placeholder title="الإعدادات" phase={8} /> },
    ],
  },
  // Component library + theme playground (hidden from production later).
  { path: '/ui', HydrateFallback: PageLoading, lazy: { Component: async () => (await import('./pages/UiGallery')).UiGallery } },
  { path: '*', Component: NotFound },
]);

function Pad({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-lg px-4 py-10">{children}</div>;
}

/** Shown for a moment while a lazy-loaded area (teacher, /ui) downloads. */
function PageLoading() {
  return (
    <div className="mx-auto max-w-lg space-y-3 p-6" aria-busy="true" aria-label="بيحمّل">
      <Skeleton className="h-7 w-1/2" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-28 w-full" />
    </div>
  );
}
