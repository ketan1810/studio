'use server'

import { suggestTransactionCategory } from '@/ai/flows/ai-transaction-categorization'
import { categories as existingCategoriesData, transactions as historicalTransactionsData } from '@/lib/data'

export async function getCategorySuggestion(transactionDescription: string) {
  if (!transactionDescription) {
    return { suggestedCategory: null, error: "Description is empty." }
  }

  try {
    const suggestion = await suggestTransactionCategory({
      transactionDescription,
      existingCategories: existingCategoriesData.map(c => c.name),
      historicalTransactions: historicalTransactionsData.map(t => ({
        description: t.description,
        category: existingCategoriesData.find(c => c.id === t.categoryId)?.name || 'Unknown'
      }))
    })

    if (suggestion && suggestion.suggestedCategory) {
      const category = existingCategoriesData.find(c => c.name.toLowerCase() === suggestion.suggestedCategory.toLowerCase());
      return { suggestedCategory: category?.id || null };
    }

    return { suggestedCategory: null, error: "Could not determine a category." };

  } catch (error) {
    console.error("AI suggestion failed:", error);
    return { suggestedCategory: null, error: "Failed to get AI suggestion." };
  }
}
