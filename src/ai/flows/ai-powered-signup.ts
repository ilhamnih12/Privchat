'use server';

/**
 * @fileOverview An AI-powered signup flow.
 *
 * - aiPoweredSignup - A function that handles the AI-powered signup process.
 * - AiPoweredSignupInput - The input type for the aiPoweredSignup function.
 * - AiPoweredSignupOutput - The return type for the aiPoweredSignup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredSignupInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  username: z.string().describe('The username of the user.'),
});
export type AiPoweredSignupInput = z.infer<typeof AiPoweredSignupInputSchema>;

const AiPoweredSignupOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether or not the user is verified.'),
  verificationMessage: z.string().describe('The message of the verification process.'),
});
export type AiPoweredSignupOutput = z.infer<typeof AiPoweredSignupOutputSchema>;

export async function aiPoweredSignup(input: AiPoweredSignupInput): Promise<AiPoweredSignupOutput> {
  return aiPoweredSignupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredSignupPrompt',
  input: {schema: AiPoweredSignupInputSchema},
  output: {schema: AiPoweredSignupOutputSchema},
  prompt: `You are an AI-powered verification system.

You will use this information to verify the user, and set the isVerified output field appropriately.

Use the following as the primary source of information about the user.

Username: {{{username}}}
Photo: {{media url=photoDataUri}}

Respond with the result of the verification process, and a message to the user.`,
});

const aiPoweredSignupFlow = ai.defineFlow(
  {
    name: 'aiPoweredSignupFlow',
    inputSchema: AiPoweredSignupInputSchema,
    outputSchema: AiPoweredSignupOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
