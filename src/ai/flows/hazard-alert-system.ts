'use server';

/**
 * @fileOverview This file defines a Genkit flow for the Hazard Alert System. The system analyzes community climate reports
 *   and alerts authorities to potential hazards.
 *
 * - `analyzeReportsAndAlert` -  Analyzes community climate reports and triggers alerts for potential hazards.
 * - `HazardAlertInput` -  The input type for the analyzeReportsAndAlert function.
 * - `HazardAlertOutput` -  The return type for the analyzeReportsAndAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define schemas for input and output
const HazardAlertInputSchema = z.object({
  communityReports: z.array(
    z.string().describe('A community climate report describing unusual weather patterns or environmental changes.')
  ).describe('An array of community climate reports to analyze.'),
});
export type HazardAlertInput = z.infer<typeof HazardAlertInputSchema>;

const HazardAlertOutputSchema = z.object({
  hazardDetected: z.boolean().describe('Whether a potential hazard has been detected based on the reports.'),
  hazardSummary: z.string().optional().describe('A summary of the detected hazard.'),
  alertDetails: z.string().optional().describe('Details about the alert that should be sent to authorities.'),
});
export type HazardAlertOutput = z.infer<typeof HazardAlertOutputSchema>;

// Define the main function that will be called
export async function analyzeReportsAndAlert(input: HazardAlertInput): Promise<HazardAlertOutput> {
  return hazardAlertFlow(input);
}

// Define the prompt
const hazardAlertPrompt = ai.definePrompt({
  name: 'hazardAlertPrompt',
  input: {schema: HazardAlertInputSchema},
  output: {schema: HazardAlertOutputSchema},
  prompt: `You are an AI assistant that analyzes community climate reports to detect potential hazards and alert authorities.

  Analyze the following community reports:
  {{#each communityReports}}
  - {{{this}}}
  {{/each}}

  Based on these reports, determine if there is a significant hazard that requires alerting authorities.  Consider patterns indicating floods, crop failure, or heatwaves that could endanger the community.  If a hazard is detected, provide a summary of the hazard and details for the alert that needs to be sent to authorities.

  Return your analysis in the following JSON format:
  { 
    hazardDetected: true/false,
    hazardSummary: "A brief summary of the hazard (if detected)",
    alertDetails: "Details about the alert to send to authorities (if detected)"
  }
  If no hazard is detected, hazardSummary and alertDetails should not be included.
  `,
});

// Define the flow
const hazardAlertFlow = ai.defineFlow(
  {
    name: 'hazardAlertFlow',
    inputSchema: HazardAlertInputSchema,
    outputSchema: HazardAlertOutputSchema,
  },
  async input => {
    const {output} = await hazardAlertPrompt(input);
    return output!;
  }
);
