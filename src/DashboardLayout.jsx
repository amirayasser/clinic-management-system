import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { Link, Outlet } from "react-router-dom"

export default function DashboardLayout() {
  return (
    <SidebarProvider style={
      {
        "--sidebar-width": "15rem",
        "--sidebar-width-mobile": "19rem",
      }
    }>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/80 bg-card/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/80 md:px-6">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="h-5" />
            <span className="text-sm font-medium text-foreground">
              Clinic workspace
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground sm:inline-flex">
              <span className="size-1.5 rounded-full bg-primary" />
              Admin
            </span>
            <div className="ml-auto">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/">
                  View public site
                  <ExternalLink className="size-3.5" />
                </Link>
              </Button>
            </div>
          </header>

          <div className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-[1400px]">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
