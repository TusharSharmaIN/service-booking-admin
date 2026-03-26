import { Sidebar } from './sidebar';
import { MobileNav } from './mobile-nav';
import { ProtectedRoute } from './protected-route';

export function AppLayout() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <MobileNav />
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
        <ProtectedRoute />
      </main>
    </div>
  );
}
