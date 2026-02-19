'use server';
/**
 * @fileOverview A Genkit flow for setting up an online store based on business and product descriptions.
 *
 * - aiStoreSetup - A function that leverages AI to generate store branding, color schemes, and layout suggestions.
 * - AiStoreSetupInput - The input type for the aiStoreSetup function.
 * - AiStoreSetupOutput - The return type for the aiStoreSetup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiStoreSetupInputSchema = z.object({
  businessName: z.string().describe('The name of the business or online store.'),
  businessDescription: z
    .string()
    .describe('A detailed description of the business, its products, and target audience.'),
});
export type AiStoreSetupInput = z.infer<typeof AiStoreSetupInputSchema>;

const AiStoreSetupOutputSchema = z.object({
  branding: z.object({
    companyName: z
      .string()
      .describe("The suggested formal name for the company or store."),
    tagline: z.string().describe('A catchy tagline for the store.'),
    keywords: z
      .array(z.string())
      .describe('Keywords related to the business for SEO and content creation.'),
  }),
  colors: z.object({
    primaryColor: z.string().describe('A primary hex color for branding (e.g., #2563EB).'),
    accentColor: z.string().describe('An accent hex color for interactive elements (e.g., #6B7280).'),
    backgroundColor: z
      .string()
      .describe('A background hex color for a clean, airy feel (e.g., #F0F9FF).'),
    textColor: z.string().describe('A text hex color for readability (e.g., #111111).'),
  }),
  layoutSuggestions: z
    .array(z.string())
    .describe('Suggestions for the store layout and user experience, e.g., "minimalist", "e-commerce grid", "carousel hero".'),
  productCategorySuggestions: z
    .array(z.string())
    .describe('Suggested product categories based on the business description.'),
});
export type AiStoreSetupOutput = z.infer<typeof AiStoreSetupOutputSchema>;

const aiStoreSetupPrompt = ai.definePrompt({
  name: 'aiStoreSetupPrompt',
  input: {schema: AiStoreSetupInputSchema},
  output: {schema: AiStoreSetupOutputSchema},
  prompt: `You are an expert e-commerce store designer AI. Your task is to help a new user set up their online store.

Based on the following business details, suggest branding elements, a color palette, layout ideas, and product categories.

Business Name: {{{businessName}}}
Business Description: {{{businessDescription}}}

Ensure your suggestions are modern, appealing, and relevant to the business. The primary color should convey trust and innovation, the background color should be clean and airy, and the accent color should be for interactive elements. Ensure the output is valid JSON.`,
});

const aiStoreSetupFlow = ai.defineFlow(
  {
    name: 'aiStoreSetupFlow',
    inputSchema: AiStoreSetupInputSchema,
    outputSchema: AiStoreSetupOutputSchema,
  },
  async input => {
    const {output} = await aiStoreSetupPrompt(input);
    return output!;
  }
);

export async function aiStoreSetup(
  input: AiStoreSetupInput
): Promise<AiStoreSetupOutput> {
  return aiStoreSetupFlow(input);
}
