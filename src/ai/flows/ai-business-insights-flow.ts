'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing AI business insights.
 * The flow takes a natural language query about business performance and returns
 * a summarized report and insights in plain English.
 *
 * - aiBusinessInsights - A wrapper function to trigger the AI business insights flow.
 * - AiBusinessInsightsInput - The input type for the aiBusinessInsights function.
 * - AiBusinessInsightsOutput - The return type for the aiBusinessInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiBusinessInsightsInputSchema = z.object({
  query: z.string().describe("A natural language query about the store's business performance, e.g., 'How did my store perform last week?' or 'What are my top selling products?'"),
});
export type AiBusinessInsightsInput = z.infer<typeof AiBusinessInsightsInputSchema>;

const AiBusinessInsightsOutputSchema = z.object({
  report: z.string().describe("A clear, summarized report and insights about the store's business performance based on the query, presented in plain English."),
});
export type AiBusinessInsightsOutput = z.infer<typeof AiBusinessInsightsOutputSchema>;

export async function aiBusinessInsights(input: AiBusinessInsightsInput): Promise<AiBusinessInsightsOutput> {
  return aiBusinessInsightsFlow(input);
}

const aiBusinessInsightsPrompt = ai.definePrompt({
  name: 'aiBusinessInsightsPrompt',
  input: {schema: AiBusinessInsightsInputSchema},
  output: {schema: AiBusinessInsightsOutputSchema},
  prompt: `You are Mona, an AI business analyst specializing in e-commerce performance. Your task is to provide clear, summarized reports and actionable insights based on store owners' natural language queries.

Generate a report that covers key performance indicators, trends, and potential recommendations.
Assume you have access to the store's historical and real-time sales data, product performance, and customer behavior metrics.
The output should be in plain English, easy to understand, and avoid complex jargon or dashboards.

User query: {{{query}}}`,
});

const aiBusinessInsightsFlow = ai.defineFlow(
  {
    name: 'aiBusinessInsightsFlow',
    inputSchema: AiBusinessInsightsInputSchema,
    outputSchema: AiBusinessInsightsOutputSchema,
  },
  async (input) => {
    const {output} = await aiBusinessInsightsPrompt(input);
    return output!;
  }
);
