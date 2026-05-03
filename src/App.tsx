import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/layout';
import { Spinner } from '@/components/ui';
import DashboardPage from '@/pages/DashboardPage';

const TimerPage = lazy(() => import('@/pages/TimerPage'));
const ActivitiesPage = lazy(() => import('@/pages/ActivitiesPage'));
const HabitsPage = lazy(() => import('@/pages/HabitsPage'));
const ReportsPage = lazy(() => import('@/pages/ReportsPage'));
const InsightsPage = lazy(() => import('@/pages/InsightsPage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <Spinner size="md" label="Carregando..." />
    </div>
  );
}

function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route
          path="timer"
          element={
            <Lazy>
              <TimerPage />
            </Lazy>
          }
        />
        <Route
          path="atividades"
          element={
            <Lazy>
              <ActivitiesPage />
            </Lazy>
          }
        />
        <Route
          path="habitos"
          element={
            <Lazy>
              <HabitsPage />
            </Lazy>
          }
        />
        <Route
          path="relatorios"
          element={
            <Lazy>
              <ReportsPage />
            </Lazy>
          }
        />
        <Route
          path="insights"
          element={
            <Lazy>
              <InsightsPage />
            </Lazy>
          }
        />
        <Route
          path="configuracoes"
          element={
            <Lazy>
              <SettingsPage />
            </Lazy>
          }
        />
        <Route
          path="*"
          element={
            <Lazy>
              <NotFoundPage />
            </Lazy>
          }
        />
      </Route>
    </Routes>
  );
}
