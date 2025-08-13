import { useState } from "react";

import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  PanelLeft,
  Coffee,
  ThermometerSun,
} from "lucide-react";

import {
  SidebarProvider,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";


const items = [
  { title: "Home", url: "#", icon: Home },
  { title: "Chat", url: "#", icon: Coffee },
  { title: "Calendar", url: "#", icon: Calendar },
  { title: "Weather", url: "#", icon: ThermometerSun },
  { title: "Search", url: "#", icon: Search },
  { title: "Settings", url: "#", icon: Settings },
];

export function SidebarNav() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`min-h-screen sticky top-0 bg-sidebar text-sidebar-foreground border border-sidebar-border shadow transition-all duration-300 flex flex-col ${collapsed ? "w-16" : "w-41"
        }`}
    >
      <SidebarProvider>
        <SidebarContent className="flex flex-col h-full overflow-y-auto justify-between">
          {/* Top Section */}
          <div className="p-2 space-y-2">
            <SidebarGroup>
              <div className="flex">
                {!collapsed && (
                  <SidebarGroupLabel className="px-2 pt-2 -mx-2 text-sm font-medium text-sidebar-foreground">
                    F1 Live Dashboard
                  </SidebarGroupLabel>
                )}
                <div className="flex justify-center">
                  <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="h-10 w-8 flex-start items-center justify-center rounded-md hover:bg-sidebar-accent transition"
                  >
                    <PanelLeft className="h-4 w-4 m-2" />
                    <span className="sr-only">Toggle Sidebar</span>
                  </button>
                </div>
              </div>

              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <a
                          href={item.url}
                          className={`flex items-center gap-2 py-2 px-2 rounded hover:bg-sidebar-accent transition ${collapsed ? "justify-center" : ""
                            }`}
                        >
                          <item.icon className="h-5 w-5" />
                          {!collapsed && <span>{item.title}</span>}
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        </SidebarContent>
      </SidebarProvider>
    </div>
  );
}
