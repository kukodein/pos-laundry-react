import { Navigate, Outlet } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { AppFrame } from "@/components/layout/app-frame";
import { useAppStore } from "@/store/app-store";

export function ProtectedLayout() {
  const { loggedIn, toastMessage } = useAppStore();

  if (!loggedIn) return <Navigate to="/login" replace />;

  return (
    <AppFrame>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <SiteHeader />
          <div className="flex-1 overflow-y-auto">
            <Outlet />
          </div>
        </SidebarInset>
      </SidebarProvider>

      {toastMessage && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
          <div className="rounded-xl bg-foreground px-4 py-2.5 text-sm text-background shadow-lg">
            {toastMessage}
          </div>
        </div>
      )}
    </AppFrame>
  );
}
