'use server';
/**
 * @fileOverview A Genkit flow for managing products through a chat interface.
 *
 * - chatProductManagement - A function that handles product management operations based on chat input.
 * - ChatProductManagementInput - The input type for the chatProductManagement function.
 * - ChatProductManagementOutput - The return type for the chatProductManagement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input for the chat message to the flow
const ChatProductManagementInputSchema = z.object({
  message: z.string().describe("The user's chat message requesting a product management action."),
});
export type ChatProductManagementInput = z.infer<typeof ChatProductManagementInputSchema>;

// Base product schema
const ProductSchema = z.object({
  name: z.string().describe("The name of the product."),
  description: z.string().optional().describe("The description of the product."),
  price: z.number().optional().describe("The price of the product."),
  quantity: z.number().int().optional().describe("The quantity of the product in stock."),
  imageUrl: z.string().optional().describe("A photo of the product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});

// Action for adding a new product
const AddProductActionSchema = z.object({
  action: z.literal("add"),
  product: ProductSchema.required({ name: true, price: true, quantity: true }), // Name, price, quantity are required for adding
});

// Action for editing an existing product
const EditProductActionSchema = z.object({
  action: z.literal("edit"),
  productId: z.string().optional().describe("The unique ID of the product to edit."),
  productName: z.string().optional().describe("The name of the product to edit. Use this if ID is not available."),
  updates: ProductSchema.partial().refine(data => Object.keys(data).length > 0, "At least one field must be updated."),
}).refine(data => data.productId || data.productName, "Either productId or productName must be provided for editing.");

// Action for removing a product
const RemoveProductActionSchema = z.object({
  action: z.literal("remove"),
  productId: z.string().optional().describe("The unique ID of the product to remove."),
  productName: z.string().optional().describe("The name of the product to remove. Use this if ID is not available."),
}).refine(data => data.productId || data.productName, "Either productId or productName must be provided for removal.");

// Action for bulk uploading products
const BulkUploadActionSchema = z.object({
  action: z.literal("bulk_upload"),
  products: z.array(ProductSchema.required({ name: true, price: true, quantity: true })).describe("An array of products to be added or updated. Each product must have a name, price, and quantity."),
});

// Discriminated union for all possible product management actions
const ProductManagementActionSchema = z.discriminatedUnion("action", [
  AddProductActionSchema,
  EditProductActionSchema,
  RemoveProductActionSchema,
  BulkUploadActionSchema,
]);

// Output of the flow
const ChatProductManagementOutputSchema = z.object({
  status: z.enum(["success", "failure"]).describe("The status of the product management operation."),
  message: z.string().describe("A user-friendly message about the outcome of the action."),
  productChanges: z.array(ProductSchema).optional().describe("Optional details about the product(s) that were affected."),
});
export type ChatProductManagementOutput = z.infer<typeof ChatProductManagementOutputSchema>;

// Mock product database for demonstration
let mockProducts: Array<z.infer<typeof ProductSchema> & { id: string }> = [
  { id: "prod-001", name: "Ankara Tote Bag", description: "Stylish Ankara tote bag", price: 10000, quantity: 50, imageUrl: "" },
  { id: "prod-002", name: "Beaded Necklace", description: "Handmade beaded necklace", price: 5000, quantity: 100, imageUrl: "" },
];
let nextProductId = mockProducts.length + 1;

// Define the prompt that will parse the user's message into a structured action
const productManagementPrompt = ai.definePrompt({
  name: 'productManagementPrompt',
  input: { schema: ChatProductManagementInputSchema },
  output: { schema: ProductManagementActionSchema },
  prompt: `You are an AI assistant for a store owner. Your task is to interpret the user's chat message and extract the intended product management action into a structured JSON format.

The available actions are:
- "add": To add a new product. Requires product name, price, and quantity. Description and imageUrl are optional.
- "edit": To modify an existing product. Requires either the product's unique ID or its name, and at least one field to update (e.g., new price, new quantity, new description, new image).
- "remove": To delete a product. Requires either the product's unique ID or its name.
- "bulk_upload": To add or update multiple products at once. Requires an array of products, where each product must have a name, price, and quantity.

Here are some examples:

User: "Add a new product called 'Leather Wallet', it costs ₦8,500 and I have 30 in stock."
Output:
{
  "action": "add",
  "product": {
    "name": "Leather Wallet",
    "price": 8500,
    "quantity": 30,
    "description": "A stylish leather wallet."
  }
}

User: "Update the price of 'Ankara Tote Bag' to ₦12,000."
Output:
{
  "action": "edit",
  "productName": "Ankara Tote Bag",
  "updates": {
    "price": 12000
  }
}

User: "Remove the 'Beaded Necklace' from my inventory."
Output:
{
  "action": "remove",
  "productName": "Beaded Necklace"
}

User: "I want to add multiple products. Here is a list:
- Product A, ₦5000, 20 units
- Product B, ₦10000, 15 units, description: Limited edition
- Product C, ₦2000, 50 units"
Output:
{
  "action": "bulk_upload",
  "products": [
    { "name": "Product A", "price": 5000, "quantity": 20 },
    { "name": "Product B", "price": 10000, "quantity": 15, "description": "Limited edition" },
    { "name": "Product C", "price": 2000, "quantity": 50 }
  ]
}

If the user mentions an image (e.g., provides a data URI), make sure to capture it in the `imageUrl` field. If no image is explicitly mentioned, omit the `imageUrl` field.

Now, interpret the following message:
{{{message}}}`,
});

// Define the Genkit flow for chat-based product management
const chatProductManagementFlow = ai.defineFlow(
  {
    name: 'chatProductManagementFlow',
    inputSchema: ChatProductManagementInputSchema,
    outputSchema: ChatProductManagementOutputSchema,
  },
  async (input) => {
    const { output: action } = await productManagementPrompt(input);

    let status: 'success' | 'failure' = 'failure';
    let message: string = 'Could not process your request.';
    let productChanges: Array<z.infer<typeof ProductSchema>> = []; // This will hold the products affected

    if (!action) {
      return {
        status: 'failure',
        message: 'Could not understand the product management action.',
      };
    }

    try {
      switch (action.action) {
        case 'add': {
          const newProduct: z.infer<typeof ProductSchema> & { id: string } = { ...action.product, id: `prod-${nextProductId.toString().padStart(3, '0')}` };
          mockProducts.push(newProduct);
          nextProductId++;
          status = 'success';
          message = `Product '${newProduct.name}' added successfully with ID '${newProduct.id}'.`;
          productChanges.push(newProduct);
          break;
        }
        case 'edit': {
          const identifier = action.productId || action.productName;
          if (!identifier) {
            message = 'Product ID or name is required for editing.';
            break;
          }
          const productIndex = action.productId
            ? mockProducts.findIndex(p => p.id === action.productId)
            : mockProducts.findIndex(p => p.name.toLowerCase() === (action.productName?.toLowerCase() || ''));

          if (productIndex !== -1) {
            const existingProduct = mockProducts[productIndex];
            const updatedProduct = { ...existingProduct, ...action.updates };
            mockProducts[productIndex] = updatedProduct;
            status = 'success';
            message = `Product '${existingProduct.name}' (ID: ${existingProduct.id}) updated successfully.`;
            productChanges.push(updatedProduct);
          } else {
            message = `Product '${identifier}' not found.`;
          }
          break;
        }
        case 'remove': {
          const identifier = action.productId || action.productName;
          if (!identifier) {
            message = 'Product ID or name is required for removal.';
            break;
          }
          let removedProduct: (z.infer<typeof ProductSchema> & { id: string }) | undefined;
          const initialLength = mockProducts.length;
          // Filter out the product(s) to be removed
          mockProducts = mockProducts.filter(p => {
            const isMatch = (action.productId && p.id === action.productId) ||
                            (action.productName && p.name.toLowerCase() === (action.productName?.toLowerCase() || ''));
            if (isMatch) {
              removedProduct = p; // Capture the removed product
            }
            return !isMatch;
          });

          if (mockProducts.length < initialLength) {
            status = 'success';
            message = `Product '${identifier}' removed successfully.`;
            if (removedProduct) {
                productChanges.push(removedProduct); // Return the full details of the removed product
            }
          } else {
            message = `Product '${identifier}' not found.`;
          }
          break;
        }
        case 'bulk_upload': {
          if (!action.products || action.products.length === 0) {
            message = 'No products provided for bulk upload.';
            break;
          }
          const affectedProducts: Array<z.infer<typeof ProductSchema>> = [];
          for (const prod of action.products) {
            const productIndex = mockProducts.findIndex(p => p.name.toLowerCase() === prod.name.toLowerCase());
            if (productIndex !== -1) {
              // Update existing product
              const existingProduct = mockProducts[productIndex];
              const updatedProduct = { ...existingProduct, ...prod };
              mockProducts[productIndex] = updatedProduct;
              affectedProducts.push(updatedProduct);
            } else {
              // Add new product
              const newProduct = { ...prod, id: `prod-${nextProductId.toString().padStart(3, '0')}` };
              mockProducts.push(newProduct);
              nextProductId++;
              affectedProducts.push(newProduct);
            }
          }
          status = 'success';
          message = `${affectedProducts.length} product(s) added or updated successfully.`;
          productChanges.push(...affectedProducts);
          break;
        }
        default:
          message = `Unsupported action: ${(action as any).action}`;
      }
    } catch (error: any) {
      message = `An error occurred: ${error.message}`;
      status = 'failure';
    }

    return {
      status,
      message,
      productChanges,
    };
  }
);

export async function chatProductManagement(input: ChatProductManagementInput): Promise<ChatProductManagementOutput> {
  return chatProductManagementFlow(input);
}
