import { useLocation, useNavigate } from "react-router-dom";
import { ChevronsUpDown, Droplets, LayoutDashboard, ListChecks, ReceiptText, ShoppingCart } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavUser } from "@/components/layout/nav-user";
import { SHOP_NAME } from "@/lib/data";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/pos", label: "Transaksi Baru", icon: ShoppingCart },
  { to: "/receipt", label: "Struk", icon: ReceiptText },
  { to: "/queue", label: "Antrian", icon: ListChecks },
];

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { open, isMobile, setOpenMobile } = useSidebar();
  const collapsed = !open && !isMobile;

  const go = (to: string) => {
    navigate(to);
    setOpenMobile(false);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="data-[state=open]:bg-sidebar-accent">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Droplets className="size-4" />
                  </div>
                  {!collapsed && (
                    <>
                      <div className="grid flex-1 text-left leading-tight">
                        <span className="truncate text-sm font-semibold">{SHOP_NAME}</span>
                        <span className="truncate text-xs text-sidebar-foreground/60">Outlet Melati</span>
                      </div>
                      <ChevronsUpDown className="ml-auto size-4 opacity-60" />
                    </>
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem disabled>Outlet Melati (aktif)</DropdownMenuItem>
                <DropdownMenuItem disabled>+ Tambah toko (belum tersedia)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu>
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <SidebarMenuItem key={to}>
                <SidebarMenuButton
                  isActive={location.pathname === to}
                  tooltip={label}
                  onClick={() => go(to)}
                >
                  <Icon />
                  {!collapsed && <span>{label}</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
