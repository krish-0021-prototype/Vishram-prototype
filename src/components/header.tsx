'use client';

import Link from 'next/link';
import * as React from 'react';
import {
  Menu,
  Home,
  Search,
  LogIn,
  UserPlus,
  Moon,
  Sun,
  LayoutDashboard,
  Globe,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Logo } from './ui/logo';
import { usePathname } from 'next/navigation';
import { SearchBar } from './search-bar';
import { cn } from '@/lib/utils';

// This is a mock user. In a real app, you'd get this from your auth context.
const user = null; // or { name: "Ravi Kumar", role: "homeowner", avatarUrl: "https://github.com/shadcn.png" }

const navLinks = [
  { href: '/search', label: 'Find a Stay', icon: Search },
  { href: '/dashboard/listings', label: 'For Homeowners', icon: Home },
];

export function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        isHomePage && !isScrolled ? 'border-transparent' : 'border-border'
      )}
    >
      <div className="container flex flex-col">
        <div
          className={cn(
            'flex items-center transition-all duration-300',
            isHomePage && !isScrolled ? 'h-24' : 'h-20'
          )}
        >
          <div className="mr-auto hidden md:flex">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
            </Link>
          </div>

          <div
            className={cn(
              'transition-all duration-300 w-full max-w-2xl',
              isHomePage
                ? isScrolled
                  ? 'mx-auto'
                  : 'hidden'
                : 'mx-auto'
            )}
          >
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="/dashboard/listings">Become a host</Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Globe className="h-5 w-5" />
                </Link>
              </Button>
            </div>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="rounded-full flex items-center gap-2 pl-1 pr-3"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>
                        {user.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <Menu className="h-5 w-5 text-muted-foreground" />
                    <span className="sr-only">Toggle user menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user.role === 'homeowner' && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Bookings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="rounded-full flex items-center gap-2 pl-1 pr-3"
                  >
                    <Menu className="h-5 w-5 text-muted-foreground" />
                    <Avatar className="h-8 w-8 bg-muted text-muted-foreground">
                      <UserPlus />
                    </Avatar>
                    <span className="sr-only">Toggle user menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/signup">
                      <span className="font-semibold">Sign up</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/login">
                      <span>Log in</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/listings">
                      <span>Become a host</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
        {isHomePage && (
          <div
            className={cn(
              'pb-4 transition-all duration-300 ease-in-out',
              !isScrolled ? 'h-auto opacity-100' : 'h-0 opacity-0 invisible'
            )}
          >
            <SearchBar />
          </div>
        )}
      </div>
    </header>
  );
}
