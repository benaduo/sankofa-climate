"use client";

import {
  Book,
  BotMessageSquare,
  CircleHelp,
  MapPin,
  Recycle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { View } from "@/lib/types";
import Image from "next/image";

interface DashboardProps {
  setActiveView: (view: View) => void;
}

export function Dashboard({ setActiveView }: DashboardProps) {
  const quickAccessItems = [
    {
      title: "Log a Report",
      description: "Share local climate events.",
      icon: MapPin,
      view: "reports" as View,
    },
    {
      title: "View Challenges",
      description: "Join community eco-projects.",
      icon: Recycle,
      view: "challenges" as View,
    },
    {
      title: "Read Wisdom",
      description: "Learn from elders' insights.",
      icon: CircleHelp,
      view: "wisdom" as View,
    },
    {
      title: "Learn Something New",
      description: "Explore the education hub.",
      icon: Book,
      view: "education" as View,
    },
    {
      title: "Check for Hazards",
      description: "Run AI-powered analysis.",
      icon: BotMessageSquare,
      view: "hazard_alert" as View,
    },
  ];
  return (
    <div className="space-y-8">
      <Card className="border-0 shadow-none bg-transparent">
        <div className="md:grid md:grid-cols-2 md:items-center md:gap-8">
            <div className="space-y-4">
                 <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary font-headline">
                    Welcome to Sankofa Climate
                </h1>
                <p className="text-lg text-muted-foreground">
                    Your community hub for tracking climate change, sharing wisdom, and taking action. Together, we can build a resilient future for Ghana.
                </p>
            </div>
            <div className="mt-8 md:mt-0 flex justify-center">
                <Image
                src="https://placehold.co/600x400.png"
                alt="Ghanaian community"
                width={500}
                height={300}
                className="rounded-xl shadow-lg"
                data-ai-hint="ghanaian community smiling"
                />
            </div>
        </div>
      </Card>

      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Quick Access</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {quickAccessItems.map((item) => (
            <Card
              key={item.title}
              onClick={() => setActiveView(item.view)}
              className="cursor-pointer hover:border-primary/80 hover:bg-secondary/50 transition-all duration-200"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {item.title}
                </CardTitle>
                <item.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
