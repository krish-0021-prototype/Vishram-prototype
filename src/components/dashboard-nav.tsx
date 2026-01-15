'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  BookCheck,
  LayoutGrid,
  PlusSquare,
  Home,
} from 'lucide-react';

const menuItems = [
  { href: '/dashboard', label: 'Bookings', icon: BookCheck },
  { href: '/dashboard/listings', label: 'My Listings', icon: LayoutGrid },
  { href: '/dashboard/onboarding', label: 'Add Listing', icon: PlusSquare },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarContent className="p-2">
      <SidebarMenu>
        {menuItems.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <Link href={href}>
              <SidebarMenuButton
                isActive={pathname === href}
                tooltip={label}
                className="w-full justify-start"
              >
                <Icon className="size-4" />
                <span>{label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
         <SidebarMenuItem>
            <Link href="/">
              <SidebarMenuButton
                tooltip="Back to Home"
                className="w-full justify-start mt-8"
                variant="outline"
              >
                <Home className="size-4" />
                <span>Back to Home</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  );
}
