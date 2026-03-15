'use server';
/**
 * @fileOverview An AI agent for suggesting spending categories for new transactions.
 *
 * - suggestTransactionCategory - A function that handles the transaction categorization process.
 * - SuggestTransactionCategoryInput - The input type for the suggestTransactionCategory function.
 * - SuggestTransactionCategoryOutput - The return type for the suggestTransactionCategory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestTransactionCategoryInputSchema = z.object({
  transactionDescription: z
    .string()
    .describe('The description of the new transaction.'),
  existingCategories: z
    .array(z.string())
    .describe('A list of existing spending categories defined by the user.'),
  historicalTransactions: z
    .array(
      z.object({
        description: z.string().describe('Description of a past transaction.'),
        category: z.string().describe('The category assigned to the past transaction.'),
      })
    )
    .optional()
    .describe(
      'Optional: A list of historical transactions with their descriptions and assigned categories to learn from.'
    ),
});
export type SuggestTransactionCategoryInput = z.infer<
  typeof SuggestTransactionCategoryInputSchema
>;

const SuggestTransactionCategoryOutputSchema = z.object({
  suggestedCategory: z
    .string()
    .describe('The AI\'s suggested spending category for the transaction.'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .optional()
    .describe(
      'An optional score (0-1) indicating the AI\'s confidence in the suggested category.'
    ),
});
export type SuggestTransactionCategoryOutput = z.infer<
  typeof SuggestTransactionCategoryOutputSchema
>;

export async function suggestTransactionCategory(
  input: SuggestTransactionCategoryInput
): Promise<SuggestTransactionCategoryOutput> {
  return suggestTransactionCategoryFlow(input);
}

const transactionCategorizationPrompt = ai.definePrompt({
  name: 'transactionCategorizationPrompt',
  input: { schema: SuggestTransactionCategoryInputSchema },
  output: { schema: SuggestTransactionCategoryOutputSchema },
  prompt: `You are an expert financial assistant tasked with categorizing transactions.

Here is a new transaction:
Transaction Description: {{{transactionDescription}}}

Here are the available spending categories:
{{#each existingCategories}}
- {{{this}}}
{{/each}}

{{#if historicalTransactions}}
Here are some examples of past transactions and their assigned categories to help you learn the user's preferences:
{{#each historicalTransactions}}
Description: {{{description}}}
Category: {{{category}}}

{{/each}}
{{/if}}

Based on the transaction description and the provided categories (and historical data if available), please suggest the most relevant spending category from the 'existingCategories' list. If you are very confident, you may also provide a confidence score between 0 and 1.

Your response MUST be a JSON object conforming to the following schema:
${JSON.stringify(SuggestTransactionCategoryOutputSchema.shape, null, 2)}`,
});

const suggestTransactionCategoryFlow = ai.defineFlow(
  {
    name: 'suggestTransactionCategoryFlow',
    inputSchema: SuggestTransactionCategoryInputSchema,
    outputSchema: SuggestTransactionCategoryOutputSchema,
  },
  async (input) => {
    const { output } = await transactionCategorizationPrompt(input);
    return output!;
  }
);
