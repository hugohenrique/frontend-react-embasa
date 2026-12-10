import { ClipboardList, Droplet, House, LogIn } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/shared/ui/sidebar";

const itemAtivo = "data-active:shadow-[inset_3px_0_0_var(--sidebar-primary)]";

export default function LayoutPrincipal() {
  const { pathname } = useLocation();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 px-2 py-2">
            <span className="grid size-8 place-items-center rounded-sm bg-sidebar-primary text-sidebar-primary-foreground">
              <Droplet className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold">Equipes de Campo</span>
              <span className="block text-xs text-sidebar-foreground/70">Operação Norte</span>
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-sidebar-foreground/60">Trabalho</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/"}
                    className={itemAtivo}
                    render={<Link to="/" />}
                  >
                    <House />
                    Meu dia
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton disabled>
                    <ClipboardList />
                    Minhas ordens
                  </SidebarMenuButton>
                  <SidebarMenuBadge className="text-sidebar-foreground/60">sexta</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton disabled>
                    <LogIn />
                    Entrar
                  </SidebarMenuButton>
                  <SidebarMenuBadge className="text-sidebar-foreground/60">hoje</SidebarMenuBadge>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b bg-card px-4">
          <SidebarTrigger />
          <span className="text-sm font-bold md:hidden">Equipes de Campo</span>
        </header>
        <div className="mx-auto w-full max-w-3xl p-4 sm:p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
