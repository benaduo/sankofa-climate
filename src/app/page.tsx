"use client";

import * as React from "react";
import {
  Book,
  BotMessageSquare,
  ChevronDown,
  CircleHelp,
  LayoutGrid,
  MapPin,
  Recycle,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SankofaSvg } from "@/components/icons/SankofaSvg";
import { Dashboard } from "@/components/dashboard";
import { CommunityReports } from "@/components/reports";
import { WisdomWall } from "@/components/wisdom-wall";
import { Challenges } from "@/components/challenges";
import { EducationHub } from "@/components/education";
import { HazardAlert } from "@/components/hazard-alert";

type View =
  | "dashboard"
  | "reports"
  | "wisdom"
  | "challenges"
  | "education"
  | "hazard_alert";

export default function Home() {
  const [activeView, setActiveView] = React.useState<View>("dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard setActiveView={setActiveView} />;
      case "reports":
        return <CommunityReports />;
      case "wisdom":
        return <WisdomWall />;
      case "challenges":
        return <Challenges />;
      case "education":
        return <EducationHub />;
      case "hazard_alert":
        return <HazardAlert />;
      default:
        return <Dashboard setActiveView={setActiveView} />;
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-3">
            <SankofaSvg className="size-8 text-primary" />
            <div className="flex flex-col">
              <h2 className="text-lg font-bold font-headline tracking-tight">
                Sankofa Climate
              </h2>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("dashboard")}
                isActive={activeView === "dashboard"}
                tooltip="Dashboard"
              >
                <LayoutGrid />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("reports")}
                isActive={activeView === "reports"}
                tooltip="Climate Reports"
              >
                <MapPin />
                <span>Climate Reports</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("wisdom")}
                isActive={activeView === "wisdom"}
                tooltip="Local Wisdom"
              >
                <CircleHelp />
                <span>Local Wisdom</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("challenges")}
                isActive={activeView === "challenges"}
                tooltip="Challenges"
              >
                <Recycle />
                <span>Challenges</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("education")}
                isActive={activeView === "education"}
                tooltip="Education Hub"
              >
                <Book />
                <span>Education Hub</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("hazard_alert")}
                isActive={activeView === "hazard_alert"}
                tooltip="Hazard Alert System"
              >
                <BotMessageSquare />
                <span>Hazard Alert System</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="bg-background/80 backdrop-blur-sm">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/50 p-4 backdrop-blur-sm sm:justify-end">
          <SidebarTrigger className="sm:hidden" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2"
                aria-label="User menu"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src="https://placehold.co/40x40.png"
                    alt="User"
                    data-ai-hint="ghanaian person"
                  />
                  <AvatarFallback>KA</AvatarFallback>
                </Avatar>
                <span className="hidden md:inline">Kofi Anan</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
