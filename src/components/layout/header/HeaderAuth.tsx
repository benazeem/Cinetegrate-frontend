import { Link, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import logo from '@/assets/logo/LogoDark.png';
import { useAppSelector } from '@/hooks/redux';
import { useLogoutMutation } from '@/services/authApi';
import { toast } from 'sonner';
import { ThemeSelector } from '@/components/shared/ThemeSelector';

const navItems = [
  { label: 'Dashboard', href: '/app/dashboard' },
  { label: 'Projects', href: '/app/projects' },
  { label: 'Videos', href: '/app/videos' },
  { label: 'Assets', href: '/app/assets' },
  { label: 'Settings', href: '/app/settings' },
];

export function HeaderAuth() {
  const { user } = useAppSelector((state) => state.auth);
  const [logout] = useLogoutMutation();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout().unwrap();
      toast.success('Logout successful!');
      navigate('/');
    } catch (error) {
      toast.error(`Unable to logout \n ${(error as Error).message}`);
    }
  }

  const initials =
    user?.displayName?.slice(0, 2).toUpperCase() ||
    user?.email?.slice(0, 2).toUpperCase();

  return (
    <>
      <div className="flex items-center gap-6">
        <Link
          to="/app"
          className="ml-4 text-lg font-semibold tracking-tight flex items-center gap-1"
        >
          <img src={logo} alt="Logo" className="h-12" />
          <span>Imagine</span>
          <span className="text-red-800 text-shadow">Reels</span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
          {navItems.map((item) => {
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={
                  active
                    ? 'text-foreground font-medium'
                    : 'hover:text-foreground transition-colors'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3 mr-3">
        <ThemeSelector />

        <div className="flex md:hidden z-1000">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full mr-2"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="z-1000 bg-background/90 backdrop-blur-2xl px-2 rounded-l-xl"
            >
              <div className="mt-10 flex flex-col gap-3 text-sm">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button
                  variant="destructive"
                  className="mt-4"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer border border-white/20 shadow-soft">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/app/profile">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/app/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive"
            >
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}
