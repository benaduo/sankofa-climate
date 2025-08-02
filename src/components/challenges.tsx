"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Medal, Trophy } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const challenges = [
  {
    title: "Plastic-Free Market Day",
    description: "Help organize a market day where vendors use banana leaves and paper bags instead of plastic.",
    progress: 75,
    reward: "Eco-Warrior Badge",
  },
  {
    title: "Community Clean-Up Drive",
    description: "Join the weekly clean-up at the town square and community river bank.",
    progress: 40,
    reward: "Community Champion",
  },
  {
    title: "Upcycling Innovators",
    description: "Create a useful or artistic item from discarded materials. Showcase it at the community center.",
    progress: 90,
    reward: "Creative Recycler",
  },
];

const leaderboard = [
  { rank: 1, name: "Ama's Upcyclers", points: 1250 },
  { rank: 2, name: "Koforidua Clean Crew", points: 1100 },
  { rank: 3, name: "The Green Warriors", points: 950 },
  { rank: 4, name: "Recycle Rangers", points: 800 },
];

export function Challenges() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold font-headline text-primary">Trash-to-Treasure Challenges</h1>
            <p className="text-muted-foreground">
                Join competitions for upcycling, clean-ups, and more. Earn badges and help our community!
            </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {challenges.map((challenge) => (
            <Card key={challenge.title}>
              <CardHeader>
                <CardTitle>{challenge.title}</CardTitle>
                <CardDescription>{challenge.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Progress value={challenge.progress} />
                  <p className="text-sm text-muted-foreground">{challenge.progress}% Complete</p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Badge variant="outline" className="border-accent text-accent">
                  <Medal className="mr-1 h-3 w-3" />
                  {challenge.reward}
                </Badge>
                <Button>Join</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Trophy className="text-accent"/>
                Community Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Rank</TableHead>
                  <TableHead>Team</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboard.map((entry) => (
                  <TableRow key={entry.rank}>
                    <TableCell className="font-medium">{entry.rank}</TableCell>
                    <TableCell>{entry.name}</TableCell>
                    <TableCell className="text-right">{entry.points}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
