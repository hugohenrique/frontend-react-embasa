import { ClipboardList, Droplet, House, LogIn, LogOut } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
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
import { useSessao } from "@/features/autenticacao";

const itemAtivo = "data-active:shadow-[inset_3px_0_0_var(--sidebar-primary)]";

const nomesPerfil = {
  tecnico: "Técnico",
  supervisor: "Supervisor",
  gestor: "Gestor"
};

export default function LayoutPrincipal() {
  const { pathname } = useLocation();
  const { usuario, sair } = useSessao();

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
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center justify-between gap-2 px-2 py-1">
            <span className="min-w-0 leading-tight">
              <span className="block text-xs text-sidebar-foreground">
                {usuario?.nome}
              </span>
              <span className="block text-xs text-sidebar-foreground/70">
                {usuario && nomesPerfil[usuario.perfil]}
              </span>
            </span>
            <SidebarMenuButton className="w-auto" onClick={sair}>
              <LogOut />
              Sair
            </SidebarMenuButton>
          </div>
        </SidebarFooter>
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
