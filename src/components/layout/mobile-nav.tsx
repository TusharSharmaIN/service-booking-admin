import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, LayoutGrid, Calendar, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth.store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthStore();

  const navLinks = [
    { to: '/services', label: 'Services', icon: LayoutGrid, end: true },
    { to: '/bookings', label: 'Bookings', icon: Calendar },
  ];

  return (
    <div className="md:hidden border-b p-4 bg-background flex items-center justify-between">
      <div className="font-bold text-lg">Service Admin</div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          }
        />
        <SheetContent side="left" className="w-[280px] p-0 flex flex-col">
          <SheetHeader className="p-6 border-b text-left">
            <SheetTitle className="font-bold text-xl">Service Admin</SheetTitle>
            {user && (
              <div className="flex flex-col gap-1 mt-2">
                <span className="text-sm font-medium">{user.name}</span>
                <Badge variant="secondary" className="w-fit">
                  {user.role}
                </Badge>
              </div>
            )}
          </SheetHeader>

          <nav className="flex-1 p-4 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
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
              className="w-full justify-start gap-3 text-red-500"
              onClick={() => {
                logout();
                setOpen(false);
              }}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
