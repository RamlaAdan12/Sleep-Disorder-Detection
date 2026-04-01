import { Sidebar } from './Sidebar';
import { ReactNode, useState } from 'react';
import { useIsMobile } from "../hooks/useMobile";
import { Menu } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Sidebar for desktop or mobile overlay */}
      {(!isMobile || sidebarOpen) && (
        <Sidebar
          // You can pass collapsed or mobile state if needed
        />
      )}

      {/* Overlay for mobile when sidebar is open */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-10"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className={`flex-1 min-h-screen transition-all duration-300 lg:pl-64`}>
        {/* Header */}
        <header className="p-4 lg:p-6 border-b border-muted flex justify-between items-center sticky top-0 bg-background z-10">
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="mr-2 p-2 rounded-md hover:bg-muted/20"
            >
              <Menu className="h-6 w-6" />
            </button>
          )}
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-6 space-y-6">{children}</div>
      </main>

      {/* Floating action button */}
      <button className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:bg-primary/90 transition-colors z-10">
        +
      </button>
    </div>
  );
}