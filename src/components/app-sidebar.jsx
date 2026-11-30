import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/auth/AuthContext"
import { cn } from "@/lib/utils"
import {
  Building2,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  Users,
} from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"

const navItems = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Appointments", to: "/admin/appointments", icon: CalendarDays },
  { label: "Doctors", to: "/admin/doctors", icon: Stethoscope },
  { label: "Patients", to: "/admin/patients", icon: Users },
  { label: "Departments", to: "/departments", icon: Building2 },
]

const getDisplayName = (user) =>
  user?.firstName || user?.username || user?.name || "Admin"

export function AppSidebar() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  const displayName = getDisplayName(user)
  const initials = displayName.slice(0, 1).toUpperCase()

  const handleLogout = () => {
    logout()
  }

  const isItemActive = (item) =>
    item.exact ? pathname === item.to : pathname.startsWith(item.to)

  return (
    <Sidebar dir="ltr" side="left">
      <SidebarHeader className="border-b border-sidebar-border/70 p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg" className="h-auto p-2">
              <Link to="/admin" className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                  <Stethoscope className="size-4" />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-sm font-semibold tracking-tight text-foreground">
                    DocBook
                  </span>
                  <span className="mt-1 text-[11px] font-medium text-muted-foreground">
                    Clinic workspace
                  </span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isItemActive(item)
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.label}
                      className={cn(
                        "relative h-10 gap-3 rounded-md px-3 text-sidebar-foreground/80 transition-colors hover:bg-secondary/60 hover:text-foreground",
                        active &&
                          "bg-secondary font-medium text-secondary-foreground shadow-sm before:absolute before:left-0 before:top-1/2 before:h-5 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-primary hover:bg-secondary [&_svg]:text-primary"
                      )}
                    >
                      <NavLink to={item.to}>
                        <Icon className="size-4" />
                        <span>{item.label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
            Patient site
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Browse patient site"
                  className="h-10 gap-3 rounded-md px-3 text-sidebar-foreground/70 hover:bg-secondary/60 hover:text-foreground"
                >
                  <Link to="/doctors">
                    <Stethoscope className="size-4" />
                    <span>Browse doctors</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/70 p-3">
        <div className="flex items-center gap-2.5 rounded-lg bg-secondary/50 px-2.5 py-2">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {displayName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email || "Administrator"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="size-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
