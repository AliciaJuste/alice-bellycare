// frontend/src/components/layout/navbar.tsx
import { Link } from 'react-router-dom'; // Assuming react-router-dom for navigation
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; // Assuming Shadcn Avatar
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'; // Assuming Shadcn DropdownMenu

interface NavbarProps {
  isAuthenticated: boolean;
  userEmail?: string;
}

export function Navbar({ isAuthenticated, userEmail }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo/Name */}
        <Link to="/" className="flex items-center space-x-2">
          <img src="/bellycare-logo.svg" alt="BellyCare Logo" className="h-8 w-8" />{' '}
          {/* Placeholder for logo */}
          <span className="text-xl font-bold text-foreground">BellyCare</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/history"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Historial
              </Link>
              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/01.png" alt="@shadcn" /> {/* Placeholder avatar */}
                      <AvatarFallback>
                        {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{userEmail || 'Usuario'}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {userEmail || 'email@ejemplo.com'}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link to="/profile">Perfil</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>Ajustes</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Cerrar Sesión</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link to="/signup">
                <Button variant="default">Regístrate</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Navigation (Hamburger) - TODO: Implement as a Sheet/Drawer */}
        <div className="md:hidden">
          {/* Placeholder for Mobile menu button */}
          <Button variant="ghost" size="icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-menu"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </Button>
        </div>
      </div>
    </nav>
  );
}
