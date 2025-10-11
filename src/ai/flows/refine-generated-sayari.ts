'use server';

/**
 * @fileOverview Allows users to refine the generated sayari by editing the text.
 *
 * - refineGeneratedSayari - A function that handles the refinement of the generated sayari.
 * - RefineGeneratedSayariInput - The input type for the refineGeneratedSayari function.
 * - RefineGeneratedSayariOutput - The return type for the refineGeneratedSayari function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineGeneratedSayariInputSchema = z.object({
  originalSayari: z
    .string()
    .describe('The initially generated sayari that needs refinement.'),
  userEdits: z
    .string()
    .describe('The user-provided edits to the original sayari.'),
});
export type RefineGeneratedSayariInput = z.infer<typeof RefineGeneratedSayariInputSchema>;

const RefineGeneratedSayariOutputSchema = z.object({
  refinedSayari: z
    .string()
    .describe('The final, refined sayari after incorporating user edits.'),
});
export type RefineGeneratedSayariOutput = z.infer<typeof RefineGeneratedSayariOutputSchema>;

export async function refineGeneratedSayari(
  input: RefineGeneratedSayariInput
): Promise<RefineGeneratedSayariOutput> {
  return refineGeneratedSayariFlow(input);
}

const refineGeneratedSayariFlow = ai.defineFlow(
  {
    name: 'refineGeneratedSayariFlow',
    inputSchema: RefineGeneratedSayariInputSchema,
    outputSchema: RefineGeneratedSayariOutputSchema,
  },
  async input => {
    // Since the user is providing the edits, we simply return the user edits as the refined sayari.
    return {refinedSayari: input.userEdits};
  }
);
