'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating and sending PDF invoices.
 *
 * - generateInvoice: A function that initiates the invoice generation process based on a chat command.
 * - AutomatedInvoiceGenerationInput: The input type for the generateInvoice function.
 * - AutomatedInvoiceGenerationOutput: The return type for the generateInvoice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InvoiceDetailsSchema = z.object({
  customerName: z.string().describe('The full name of the customer.').max(100),
  customerEmail: z.string().email().describe('The email address of the customer to send the invoice to.').max(100),
  orderDescription: z.string().describe('A brief description of the order or items included in the invoice.').max(500),
  amount: z.number().describe('The total monetary amount of the invoice.'),
  currency: z.string().describe('The currency code for the invoice amount (e.g., NGN, USD).').max(5),
  dueDate: z.string().optional().describe('The due date for the invoice in YYYY-MM-DD format.').max(10),
});

const AutomatedInvoiceGenerationInputSchema = z.object({
  command: z.string().describe('The user\'s natural language command to generate and send an invoice.'),
});
export type AutomatedInvoiceGenerationInput = z.infer<typeof AutomatedInvoiceGenerationInputSchema>;

const AutomatedInvoiceGenerationOutputSchema = z.object({
  success: z.boolean().describe('True if the invoice was successfully generated and sent.'),
  message: z.string().describe('A confirmation or error message regarding the invoice generation.'),
  invoiceUrl: z.string().optional().describe('An optional URL to the generated invoice PDF.'),
});
export type AutomatedInvoiceGenerationOutput = z.infer<typeof AutomatedInvoiceGenerationOutputSchema>;

// Dummy function to simulate PDF generation and sending
async function _generateAndSendPdfInvoice(details: z.infer<typeof InvoiceDetailsSchema>): Promise<AutomatedInvoiceGenerationOutput> {
  console.log('Simulating PDF invoice generation and sending with details:', details);
  // In a real application, this would call an external service or perform actual PDF creation.
  // For demonstration, we return a success message.
  return {
    success: true,
    message: `Invoice for ${details.customerName} for ${details.currency} ${details.amount} (${details.orderDescription}) has been generated and sent to ${details.customerEmail}.`,
    invoiceUrl: `https://example.com/invoices/${Date.now()}.pdf`, // Placeholder URL
  };
}

const generateAndSendInvoiceTool = ai.defineTool(
  {
    name: 'generateAndSendInvoice',
    description: 'Generates a PDF invoice with the provided details and sends it to the customer\'s email address.',
    inputSchema: InvoiceDetailsSchema,
    outputSchema: AutomatedInvoiceGenerationOutputSchema,
  },
  async (input) => {
    return await _generateAndSendPdfInvoice(input);
  }
);

const automatedInvoiceGenerationPrompt = ai.definePrompt({
  name: 'automatedInvoiceGenerationPrompt',
  input: { schema: AutomatedInvoiceGenerationInputSchema },
  output: { schema: AutomatedInvoiceGenerationOutputSchema }, // Output schema expects the tool's return type
  tools: [generateAndSendInvoiceTool],
  system: `You are an AI assistant for a store manager named Mona. Your primary task is to help generate and send invoices. 
  When the user asks to generate an invoice, extract all necessary details such as customer name, customer email, order description, total amount, currency, and optionally a due date. 
  Once you have all the required information, call the 'generateAndSendInvoice' tool with these details. 
  If any critical information (customer name, customer email, order description, amount, or currency) is missing, politely ask the user for the missing details before calling the tool.
  Your response should directly reflect the outcome of the tool call or your request for more information.

  Example User Command: "Generate an invoice for Fatima for the Ankara Tote Bag, total ₦15,000, send it to fatima@example.com."
  Example Tool Call: generateAndSendInvoice(customerName='Fatima', customerEmail='fatima@example.com', orderDescription='Ankara Tote Bag', amount=15000, currency='NGN')
  `,
  prompt: `{{{command}}}`,
});

const automatedInvoiceGenerationFlow = ai.defineFlow(
  {
    name: 'automatedInvoiceGenerationFlow',
    inputSchema: AutomatedInvoiceGenerationInputSchema,
    outputSchema: AutomatedInvoiceGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await automatedInvoiceGenerationPrompt(input);
    if (!output) {
        throw new Error('No output received from the prompt.');
    }
    return output;
  }
);

export async function generateInvoice(input: AutomatedInvoiceGenerationInput): Promise<AutomatedInvoiceGenerationOutput> {
  return automatedInvoiceGenerationFlow(input);
}
