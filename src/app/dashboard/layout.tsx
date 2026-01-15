import { DashboardNav } from '@/components/dashboard-nav';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <div className="flex min-h-[calc(100vh-4rem)]">
          <Sidebar collapsible="icon" className="hidden md:block">
            <DashboardNav />
          </Sidebar>
          <SidebarInset className="flex-1 p-4 sm:p-6 lg:p-8 bg-background">
            {children}
          </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
