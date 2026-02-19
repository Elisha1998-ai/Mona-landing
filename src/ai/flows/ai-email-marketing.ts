'use server';
/**
 * @fileOverview An AI agent for composing email marketing campaigns.
 *
 * - aiEmailMarketing - A function that handles the email marketing campaign generation process.
 * - AiEmailMarketingInput - The input type for the aiEmailMarketing function.
 * - AiEmailMarketingOutput - The return type for the aiEmailMarketing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiEmailMarketingInputSchema = z.object({
  campaignDetails: z
    .string()
    .describe(
      'Details about the email marketing campaign, including the sale, products to promote, target audience, and any specific goals.'
    ),
});
export type AiEmailMarketingInput = z.infer<typeof AiEmailMarketingInputSchema>;

const AiEmailMarketingOutputSchema = z.object({
  subject: z.string().describe('The compelling subject line for the email.'),
  body: z.string().describe('The main body content of the email, formatted for readability.'),
  callToAction: z
    .string()
    .describe(
      'A clear and concise call to action for the email (e.g., "Shop Now", "Learn More").'
    ),
});
export type AiEmailMarketingOutput = z.infer<typeof AiEmailMarketingOutputSchema>;

export async function aiEmailMarketing(input: AiEmailMarketingInput): Promise<AiEmailMarketingOutput> {
  return aiEmailMarketingFlow(input);
}

const aiEmailMarketingPrompt = ai.definePrompt({
  name: 'aiEmailMarketingPrompt',
  input: {schema: AiEmailMarketingInputSchema},
  output: {schema: AiEmailMarketingOutputSchema},
  prompt: `You are an expert email marketing assistant for an e-commerce store. Your goal is to draft a compelling email marketing campaign based on the provided details.

Craft a subject line, email body, and a clear call to action that will engage the audience and drive sales.

Details for the email campaign: {{{campaignDetails}}}`,
});

const aiEmailMarketingFlow = ai.defineFlow(
  {
    name: 'aiEmailMarketingFlow',
    inputSchema: AiEmailMarketingInputSchema,
    outputSchema: AiEmailMarketingOutputSchema,
  },
  async input => {
    const {output} = await aiEmailMarketingPrompt(input);
    return output!;
  }
);
