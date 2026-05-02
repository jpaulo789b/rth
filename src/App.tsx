import { Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/layout';
import DashboardPage from '@/pages/DashboardPage';
import TimerPage from '@/pages/TimerPage';
import ActivitiesPage from '@/pages/ActivitiesPage';
import HabitsPage from '@/pages/HabitsPage';
import ReportsPage from '@/pages/ReportsPage';
import InsightsPage from '@/pages/InsightsPage';
import SettingsPage from '@/pages/SettingsPage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="timer" element={<TimerPage />} />
        <Route path="atividades" element={<ActivitiesPage />} />
        <Route path="habitos" element={<HabitsPage />} />
        <Route path="relatorios" element={<ReportsPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="configuracoes" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
