"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Mic, Waves, Leaf, Sun } from "lucide-react";

const educationTopics = [
  {
    title: "Sustainable Farming Techniques",
    icon: Leaf,
    lessons: [
      {
        title: "Introduction to Agroforestry",
        languages: ["Twi", "English"],
        content: "Learn how integrating trees and shrubs into crop and animal farming systems can enhance biodiversity, improve soil health, and increase resilience to climate change.",
      },
      {
        title: "Composting for Richer Soil",
        languages: ["Ewe", "English"],
        content: "Discover how to turn kitchen scraps and farm waste into nutrient-rich compost, reducing the need for chemical fertilizers and improving your crop yield.",
      },
    ],
  },
  {
    title: "Water Management & Conservation",
    icon: Waves,
    lessons: [
      {
        title: "Rainwater Harvesting Systems",
        languages: ["Ga", "English"],
        content: "A step-by-step guide to building simple and effective rainwater harvesting systems to store water for dry spells, reducing reliance on wells and rivers.",
      },
      {
        title: "Drip Irrigation for Small Farms",
        languages: ["Twi", "English"],
        content: "Understand the benefits of drip irrigation, which delivers water directly to the plant roots, minimizing evaporation and saving precious water resources.",
      },
    ],
  },
  {
    title: "Renewable Energy Solutions",
    icon: Sun,
    lessons: [
        {
            title: "Basics of Solar Power",
            languages: ["English"],
            content: "An introduction to how solar panels work, their benefits for households and small businesses, and how to maintain them for long-term use."
        }
    ]
  }
];

export function EducationHub() {
  return (
    <div className="space-y-6">
        <div className="text-center">
            <h1 className="text-3xl font-bold font-headline text-primary">Climate Education Hub</h1>
            <p className="text-muted-foreground mt-2">
                Short lessons on sustainability in local languages.
            </p>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {educationTopics.map((topic) => (
          <AccordionItem value={topic.title} key={topic.title}>
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                    <topic.icon className="h-6 w-6 text-primary" />
                    {topic.title}
                </div>
            </AccordionTrigger>
            <AccordionContent>
                <div className="space-y-4 pl-9">
                    {topic.lessons.map(lesson => (
                        <div key={lesson.title} className="p-4 rounded-lg bg-secondary/50 border border-secondary">
                            <h4 className="font-semibold mb-2">{lesson.title}</h4>
                            <p className="text-muted-foreground text-sm mb-4">{lesson.content}</p>
                            <div className="flex items-center justify-between">
                                <div className="flex gap-2">
                                    {lesson.languages.map(lang => (
                                        <Badge key={lang} variant="outline">{lang}</Badge>
                                    ))}
                                </div>
                                <Button variant="ghost" size="sm">
                                    <Mic className="h-4 w-4 mr-2"/>
                                    Listen
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
