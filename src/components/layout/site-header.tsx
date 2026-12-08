import { useLocation } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard Toko",
  "/pos": "Transaksi Baru",
  "/receipt": "Struk",
  "/queue": "Antrian & Status Pesanan",
};

export function SiteHeader() {
  const location = useLocation();
  const title = TITLES[location.pathname] ?? "Fresh & Fold Laundry";

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mr-1 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Badge variant="secondary" className="ml-auto">Mode Preview</Badge>
    </header>
  );
}
