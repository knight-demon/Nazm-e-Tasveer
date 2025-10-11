'use server';

import {
  generateSayariFromImage,
  GenerateSayariFromImageOutput,
} from '@/ai/flows/generate-sayari-from-image';

type ActionResult = GenerateSayariFromImageOutput & { error?: string };

export async function generateSayariAction(
  photoDataUri: string,
  style: string,
): Promise<ActionResult> {
  if (!photoDataUri) {
    return { sayari: '', error: 'No image data provided.' };
  }

  try {
    const result = await generateSayariFromImage({ photoDataUri, style });
    if (!result.sayari) {
      return { sayari: '', error: 'The AI was unable to generate a sayari for this image. Please try another one.' };
    }
    return result;
  } catch (error) {
    console.error('Error in generateSayariAction:', error);
    // This could be a more specific error message based on the error type
    return { sayari: '', error: 'An internal server error occurred during sayari generation.' };
  }
}
