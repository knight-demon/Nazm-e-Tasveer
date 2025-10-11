import { config } from 'dotenv';
config();

import '@/ai/flows/generate-sayari-from-image.ts';
import '@/ai/flows/refine-generated-sayari.ts';