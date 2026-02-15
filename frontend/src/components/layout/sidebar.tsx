// frontend/src/components/layout/sidebar.tsx
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LayoutDashboard, History, User, ChevronLeft, ChevronRight } from 'lucide-react'; // Assuming these icons are used

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
  const navItems = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
    },
    {
      label: 'Historial',
      icon: History,
      href: '/history',
    },
    {
      label: 'Perfil',
      icon: User,
      href: '/profile',
    },
  ];

  return (
    <div
      className={cn(
        'relative flex h-full flex-col justify-between border-r bg-card transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex items-center justify-center py-4 border-b">
        <Link to="/dashboard" className="flex items-center space-x-2">
          {!isCollapsed && <span className="text-xl font-bold text-foreground">BellyCare</span>}
          <img src="/bellycare-logo.svg" alt="Logo" className="h-8 w-8" />
        </Link>
      </div>

      <nav className="flex-grow p-2 space-y-1">
        {navItems.map(item => (
          <Link
            key={item.label}
            to={item.href}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-foreground transition-all hover:bg-muted',
              isCollapsed ? 'justify-center' : 'justify-start'
            )}
          >
            <item.icon className={cn('h-5 w-5', isCollapsed ? 'mr-0' : 'mr-3')} />
            {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="py-2 border-t">
        <Button
          variant="ghost"
          className="w-full flex justify-center py-2"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expandir Sidebar' : 'Colapsar Sidebar'}
        >
          {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
