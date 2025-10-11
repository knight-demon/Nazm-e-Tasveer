'use server';

/**
 * @fileOverview Generates a sayari (a form of Urdu poetry) based on the content of an uploaded image.
 *
 * - generateSayariFromImage - A function that takes an image and generates a relevant sayari.
 * - GenerateSayariFromImageInput - The input type for the generateSayariFromImage function.
 * - GenerateSayariFromImageOutput - The return type for the generateSayariFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSayariFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to inspire the sayari, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  style: z
    .string()
    .describe('The style of the sayari to generate (e.g., love, emotional, motivational, best friend).'),
});
export type GenerateSayariFromImageInput = z.infer<
  typeof GenerateSayariFromImageInputSchema
>;

const GenerateSayariFromImageOutputSchema = z.object({
  sayari: z.string().describe('The generated sayari based on the image.'),
});
export type GenerateSayariFromImageOutput = z.infer<
  typeof GenerateSayariFromImageOutputSchema
>;

export async function generateSayariFromImage(
  input: GenerateSayariFromImageInput
): Promise<GenerateSayariFromImageOutput> {
  return generateSayariFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSayariFromImagePrompt',
  input: {schema: GenerateSayariFromImageInputSchema},
  output: {schema: GenerateSayariFromImageOutputSchema},
  prompt: `You are an expert Hinglish poet. You will generate a short sayari in Hinglish (a mix of Hindi and English) that
is inspired by the contents of the image provided.  The sayari should evoke the
emotions and themes present in the image.

The style of the sayari should be: {{{style}}}.

Image: {{media url=photoDataUri}}`,
});

const generateSayariFromImageFlow = ai.defineFlow(
  {
    name: 'generateSayariFromImageFlow',
    inputSchema: GenerateSayariFromImageInputSchema,
    outputSchema: GenerateSayariFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
