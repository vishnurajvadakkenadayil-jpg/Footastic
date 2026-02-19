'use server';
/**
 * @fileOverview A system flow for generating a personalized overview explaining
 * why shoe recommendations are suitable for a user's foot size and style preferences.
 *
 * - personalizeShoeRecommendationSummary - A function that generates the summary.
 * - PersonalizedShoeRecommendationSummaryInput - The input type for the function.
 * - PersonalizedShoeRecommendationSummaryOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedShoeRecommendationSummaryInputSchema = z.object({
  footLengthMM: z.number().describe('The measured foot length in millimeters.'),
  footWidthMM: z.number().describe('The measured foot width in millimeters.'),
  recommendedUKSize: z.string().describe('The recommended UK shoe size.'),
  recommendedUSSize: z.string().describe('The recommended US shoe size.'),
  recommendedEUSize: z.string().describe('The recommended EU shoe size.'),
  selectedBrand: z
    .string()
    .optional()
    .describe('The user-selected brand preference.'),
  selectedShoeType: z
    .string()
    .optional()
    .describe('The user-selected shoe type preference.'),
  selectedColor: z
    .string()
    .optional()
    .describe('The user-selected color preference.'),
  selectedPriceRange: z
    .string()
    .optional()
    .describe('The user-selected price range preference (e.g., "Under ₹2000", "Any Price (₹)").'),
  recommendedProducts: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended shoe product.'),
        brand: z.string().describe('The brand of the recommended shoe product.'),
        price: z.number().describe('The price of the recommended shoe product.'),
        productURL: z.string().url().describe('The URL to the product page.'),
        imageURL: z.string().url().describe('The URL to the product image.'),
      })
    )
    .describe('A list of recommended shoe products.'),
});
export type PersonalizedShoeRecommendationSummaryInput = z.infer<
  typeof PersonalizedShoeRecommendationSummaryInputSchema
>;

const PersonalizedShoeRecommendationSummaryOutputSchema = z
  .string()
  .describe('A personalized summary explaining the shoe recommendations.');
export type PersonalizedShoeRecommendationSummaryOutput = z.infer<
  typeof PersonalizedShoeRecommendationSummaryOutputSchema
>;

const personalizeShoeRecommendationSummaryPrompt = ai.definePrompt({
  name: 'personalizeShoeRecommendationSummaryPrompt',
  input: {schema: PersonalizedShoeRecommendationSummaryInputSchema},
  output: {schema: PersonalizedShoeRecommendationSummaryOutputSchema},
  prompt: `You are an expert fashion stylist and a shoe fitting specialist. Your task is to provide a personalized, encouraging, and informative summary to a user about their shoe recommendations.

Based on the user's foot measurements and preferences, here's the information:

User's Foot Measurements:
- Length: {{{footLengthMM}}} mm
- Width: {{{footWidthMM}}} mm

Recommended Shoe Sizes:
- UK: {{{recommendedUKSize}}}
- US: {{{recommendedUSSize}}}
- EU: {{{recommendedEUSize}}}

User's Style Preferences:
{{#if selectedBrand}} - Preferred Brand: {{{selectedBrand}}}{{/if}}
{{#if selectedShoeType}} - Preferred Shoe Type: {{{selectedShoeType}}}{{/if}}
{{#if selectedColor}} - Preferred Color: {{{selectedColor}}}{{/if}}
{{#if selectedPriceRange}} - Preferred Price Range: {{{selectedPriceRange}}}{{/if}}

Here are some of the shoes we found that match your criteria:
{{#each recommendedProducts}}
- {{{name}}} by {{{brand}}} (Price: ₹{{{price}}})
{{/each}}

Using this information, generate a personalized summary explaining why the presented shoe recommendations are suitable for the user's foot size and style preferences. Highlight how the recommendations align with their measurements and specific preferences. The summary should be concise, positive, and confident.

Start the summary with: "Great news! We've found some fantastic shoe recommendations tailored just for you." `,
});

const personalizeShoeRecommendationSummaryFlow = ai.defineFlow(
  {
    name: 'personalizeShoeRecommendationSummaryFlow',
    inputSchema: PersonalizedShoeRecommendationSummaryInputSchema,
    outputSchema: PersonalizedShoeRecommendationSummaryOutputSchema,
  },
  async input => {
    const {output} = await personalizeShoeRecommendationSummaryPrompt(input);
    return output!;
  }
);

export async function personalizeShoeRecommendationSummary(
  input: PersonalizedShoeRecommendationSummaryInput
): Promise<PersonalizedShoeRecommendationSummaryOutput> {
  return personalizeShoeRecommendationSummaryFlow(input);
}
