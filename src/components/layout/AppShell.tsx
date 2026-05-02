import { Outlet } from 'react-router-dom';
import { useDarkMode } from '@/hooks/useDarkMode';
import { Sidebar } from './Sidebar';

export function AppShell() {
  useDarkMode();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
