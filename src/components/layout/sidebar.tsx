import { NavLink } from 'react-router-dom';
import { LayoutGrid, Calendar, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth.store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Sidebar() {
  const { user, logout } = useAuthStore();

  const navLinks = [
    { to: '/services', label: 'Services', icon: LayoutGrid, end: true },
    { to: '/bookings', label: 'Bookings', icon: Calendar },
  ];

  return (
    <aside className="w-60 border-r bg-card flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b flex flex-col gap-2">
        <div className="font-bold text-xl tracking-tight">Service Admin</div>
        {user && (
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium leading-none">{user.name}</span>
            <Badge variant="secondary" className="w-fit">
              {user.role}
            </Badge>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              )
            }
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
