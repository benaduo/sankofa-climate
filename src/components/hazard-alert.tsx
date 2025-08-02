"use client";

import { useState } from "react";
import {
  analyzeReportsAndAlert,
  type HazardAlertOutput,
} from "@/ai/flows/hazard-alert-system";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BotMessageSquare, Loader2, ShieldAlert } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

const sampleReports = [
  "The river near the Asempa village has risen by two feet in the last day. The water is brown and flowing very fast.",
  "My maize crops in the north field are all yellow and wilting. We haven't had proper rain in over three weeks now.",
  "Unusually heavy rainfall for two days straight in the central district. Some smaller roads are already flooded.",
  "The heat has been unbearable for the past week, much hotter than usual for this time of year. Elderly people are staying indoors.",
  "Another report of the river rising. It's now touching the bridge supports, which is very unusual.",
  "The heatwave is affecting the market. Many vegetables are spoiling quickly in the sun.",
];

export function HazardAlert() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HazardAlertOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await analyzeReportsAndAlert({
        communityReports: sampleReports,
      });
      setResult(res);
    } catch (e) {
      console.error(e);
      setError("An error occurred while analyzing the reports. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>GenAI Hazard Alert System</CardTitle>
          <CardDescription>
            This tool uses AI to analyze recent community reports and detect potential hazards like floods or heatwaves.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-semibold">Sample Community Reports for Analysis:</h4>
            <div className="p-4 bg-secondary/50 rounded-lg max-h-60 overflow-y-auto">
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                {sampleReports.map((report, index) => (
                  <li key={index}>{report}</li>
                ))}
              </ul>
            </div>
          </div>
          <Button onClick={handleAnalysis} disabled={loading} className="w-full">
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <BotMessageSquare className="mr-2 h-4 w-4" />
            )}
            {loading ? "Analyzing..." : "Analyze Reports for Hazards"}
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Analysis Result</CardTitle>
          <CardDescription>
            The AI's assessment will appear here after analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="space-y-4">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {result && (
            <Alert variant={result.hazardDetected ? "destructive" : "default"} className={result.hazardDetected ? "" : "border-primary/50 text-primary"}>
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>
                {result.hazardDetected
                  ? "Potential Hazard Detected!"
                  : "No Significant Hazard Detected"}
              </AlertTitle>
              <AlertDescription className="space-y-2 mt-2">
                {result.hazardSummary && (
                  <p>
                    <strong>Summary:</strong> {result.hazardSummary}
                  </p>
                )}
                {result.alertDetails && (
                  <p>
                    <strong>Alert Details for Authorities:</strong> {result.alertDetails}
                  </p>
                )}
                 {!result.hazardDetected && <p>The AI analysis of community reports did not find any widespread or urgent hazards at this time.</p>}
              </AlertDescription>
            </Alert>
          )}
          {!loading && !result && !error &&(
             <div className="text-center text-muted-foreground py-8">
                <p>Click the analysis button to see results.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
