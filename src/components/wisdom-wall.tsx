"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./ui/button";
import { Quote } from "lucide-react";

const wisdomPosts = [
  {
    name: "Nana Ama",
    title: "Elder Farmer",
    avatar: "https://placehold.co/40x40.png",
    avatarHint: "ghanaian woman",
    wisdom: "When the harmattan winds carry a reddish dust, it is a sign of a dry season ahead. Plant the sorghum, not the maize, for it withstands the thirst.",
    tags: ["Farming", "Weather Prediction"],
  },
  {
    name: "Kwame Ofori",
    title: "River Keeper",
    avatar: "https://placehold.co/40x40.png",
    avatarHint: "ghanaian man",
    wisdom: "The frogs croak louder and more often when heavy rains are approaching. It is nature's way of warning us to prepare for floods near the Densu River.",
    tags: ["Rainfall", "Flooding"],
  },
  {
    name: "Adwoa Mensah",
    title: "Herbalist",
    avatar: "https://placehold.co/40x40.png",
    avatarHint: "ghanaian woman smiling",
    wisdom: "The flowering of the 'Tsooboi' tree tells us the best time to harvest medicinal herbs. Its rhythm is more reliable than any calendar.",
    tags: ["Agriculture", "Biodiversity"],
  },
];

export function WisdomWall() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline text-primary">Local Wisdom Wall</h1>
        <p className="text-muted-foreground mt-2">
          Insights from elders and farmers on climate and agriculture.
        </p>
      </div>
      <div className="text-center">
          <Button>Share Your Wisdom</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {wisdomPosts.map((post, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar>
                <AvatarImage src={post.avatar} alt={post.name} data-ai-hint={post.avatarHint} />
                <AvatarFallback>{post.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{post.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{post.title}</p>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <blockquote className="relative border-l-4 border-accent pl-4 italic text-foreground/80">
                <Quote className="absolute -top-1 -left-1 h-4 w-4 text-accent/50" />
                {post.wisdom}
              </blockquote>
            </CardContent>
            <CardFooter>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
