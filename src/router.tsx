import { Outlet, ScrollRestoration, createBrowserRouter, createHashRouter } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { FocusLayout, StudentLayout } from './layouts/StudentLayout';
import { Landing } from './pages/public/Landing';
import { Login, Signup } from './pages/public/Auth';
import { ParentReport } from './pages/public/ParentReport';
import { Privacy, Reset } from './pages/public/Static';
import { NotFound } from './pages/Placeholder';
import { CoursePage, LessonPage, MePage, PayPage, QuizPage, QuizResultPage, RedeemPage, ResultsPage, StudentHome } from './pages/student/StudentPages';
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
            { path: '/login', Component: Login },
            { path: '/signup', Component: Signup },
            { path: '/reset', Component: Reset },
            { path: '/privacy', Component: Privacy },
          ],
        },
        { path: '/parent/:token', Component: ParentReport },
        {
          path: '/app',
          Component: StudentLayout,
          children: [
            { index: true, Component: StudentHome },
            { path: 'courses', Component: CoursePage },
            { path: 'lessons/:lessonId', Component: LessonPage },
            { path: 'redeem', Component: RedeemPage },
            { path: 'pay', Component: PayPage },
            { path: 'results', Component: ResultsPage },
            { path: 'me', Component: MePage },
          ],
        },
        {
          path: '/app/quiz/:quizId',
          Component: FocusLayout,
          children: [
            { index: true, Component: QuizPage },
            { path: 'result', Component: QuizResultPage },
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
