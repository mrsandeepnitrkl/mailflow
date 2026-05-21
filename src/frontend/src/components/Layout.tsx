import ComposeModal from "@/components/ComposeModal";
import { NotificationBell } from "@/components/NotificationBell";
import { SearchBar } from "@/components/SearchBar";
import { Sidebar } from "@/components/Sidebar";
import { UserAvatarMenu } from "@/components/UserAvatarMenu";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { Outlet } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Layout() {
  const isMobile = useIsMobile();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);

  const handleCompose = () => setComposeOpen(true);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      {!isMobile && (
        <aside className="flex-shrink-0 transition-smooth">
          <Sidebar onCompose={handleCompose} collapsed={sidebarCollapsed} />
        </aside>
      )}

      {/* Mobile sidebar sheet */}
      {isMobile && (
        <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
          <SheetContent side="left" className="p-0 w-72">
            <Sidebar
              onCompose={() => {
                handleCompose();
                setMobileSidebarOpen(false);
              }}
              onClose={() => setMobileSidebarOpen(false)}
            />
          </SheetContent>
        </Sheet>
      )}

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <header className="flex items-center gap-3 px-4 py-3 bg-card border-b border-border shadow-subtle shrink-0">
          {/* Mobile menu toggle */}
          {isMobile ? (
            <button
              type="button"
              data-ocid="layout.mobile_menu_button"
              onClick={() => setMobileSidebarOpen(true)}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-muted transition-colors duration-200"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          ) : (
            <button
              type="button"
              data-ocid="layout.collapse_sidebar_button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-muted transition-colors duration-200"
              aria-label="Toggle sidebar"
            >
              <Menu size={20} />
            </button>
          )}

          {/* Search */}
          <div className="flex-1 min-w-0">
            <SearchBar />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1 shrink-0">
            <NotificationBell />
            <UserAvatarMenu />
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-auto bg-background"
          data-ocid="layout.main_content"
        >
          <Outlet />
        </main>
      </div>

      <ComposeModal
        isOpen={composeOpen}
        onClose={() => setComposeOpen(false)}
      />
    </div>
  );
}
