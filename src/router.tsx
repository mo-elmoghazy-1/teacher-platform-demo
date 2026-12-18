import { Outlet, ScrollRestoration, createBrowserRouter, createHashRouter } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { Landing } from './pages/public/Landing';
import { Privacy, Reset } from './pages/public/Static';
import { NotFound } from './pages/Placeholder';
import { Skeleton } from './components/ui';
import { DemoBar } from './demo/DemoBar';

/*
 * Route map. This is the client-demo build: every page opens without logging
 * in and shows fake data. Access rules (student vs teacher) come in phase 4.
 * The teacher area and /ui are lazy-loaded so students' phones never download them.
 */
const teacher = (name: keyof typeof import('./pages/teacher/TeacherPages')) => ({
  lazy: { Component: async () => (await import('./pages/teacher/TeacherPages'))[name] },
});

// The student area, auth and parent report load on demand too, so the public
// page that visitors open first downloads as little as possible.
const student = (name: keyof typeof import('./pages/student/StudentPages')) => ({
  lazy: { Component: async () => (await import('./pages/student/StudentPages'))[name] },
});
const auth = (name: 'Login' | 'Signup') => ({
  lazy: { Component: async () => (await import('./pages/public/Auth'))[name] },
});
const layout = (name: 'StudentLayout' | 'FocusLayout') => ({
  lazy: { Component: async () => (await import('./layouts/StudentLayout'))[name] },
});

function Root() {
  return (
    <>
      <DemoBar />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

// Hash routing for hosts that serve one file only (the private preview page).
const makeRouter = import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter : createBrowserRouter;

export const router = makeRouter(
  [
    {
      Component: Root,
      HydrateFallback: PageLoading,
      children: [
        {
          Component: PublicLayout,
          children: [
            { path: '/', Component: Landing },
            { path: '/login', ...auth('Login') },
            { path: '/signup', ...auth('Signup') },
            { path: '/reset', Component: Reset },
            { path: '/privacy', Component: Privacy },
          ],
        },
        { path: '/parent/:token', lazy: { Component: async () => (await import('./pages/public/ParentReport')).ParentReport } },
        {
          path: '/app',
          ...layout('StudentLayout'),
          children: [
            { index: true, ...student('StudentHome') },
            { path: 'courses', ...student('CoursePage') },
            { path: 'lessons/:lessonId', ...student('LessonPage') },
            { path: 'redeem', ...student('RedeemPage') },
            { path: 'pay', ...student('PayPage') },
            { path: 'results', ...student('ResultsPage') },
            { path: 'me', ...student('MePage') },
          ],
        },
        {
          path: '/app/quiz/:quizId',
          ...layout('FocusLayout'),
          children: [
            { index: true, ...student('QuizPage') },
            { path: 'result', ...student('QuizResultPage') },
          ],
        },
        {
          path: '/teacher',
          lazy: { Component: async () => (await import('./layouts/TeacherLayout')).TeacherLayout },
          children: [
            { index: true, ...teacher('TeacherOverview') },
            { path: 'courses', ...teacher('TeacherCourses') },
            { path: 'courses/lesson/:lessonId', ...teacher('LessonEditor') },
            { path: 'codes', ...teacher('CodesPage') },
            { path: 'payments', ...teacher('PaymentsPage') },
            { path: 'students', ...teacher('StudentsPage') },
            { path: 'students/:studentId', ...teacher('StudentDetail') },
            { path: 'quizzes', ...teacher('QuizzesList') },
            { path: 'quizzes/:quizId', ...teacher('QuizBuilder') },
            { path: 'news', ...teacher('NewsPage') },
            { path: 'audit', ...teacher('AuditPage') },
            { path: 'settings', ...teacher('SettingsPage') },
          ],
        },
        // Component library + theme playground.
        { path: '/ui', lazy: { Component: async () => (await import('./pages/UiGallery')).UiGallery } },
        { path: '*', Component: NotFound },
      ],
    },
  ],
  // GitHub Pages serves the site under /<repo>/; Vite's BASE_URL carries that prefix.
  import.meta.env.VITE_ROUTER === 'hash' ? {} : { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
);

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
