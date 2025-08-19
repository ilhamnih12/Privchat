'use server';

/**
 * @fileOverview An AI-powered sign-in flow for user authentication.
 *
 * - aiPoweredSignin - A function that handles the AI-powered sign-in process.
 * - AiPoweredSigninInput - The input type for the aiPoweredSignin function.
 * - AiPoweredSigninOutput - The return type for the aiPoweredSignin function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredSigninInputSchema = z.object({
  userInput: z
    .string()
    .describe("User's input, could be a username, email, or other identifier."),
  verificationData: z
    .string()
    .describe("Data for AI verification, e.g., voice recording data URI or a selfie data URI."),
  verificationDataType: z
    .string()
    .describe("Type of verification data, e.g., 'voice', 'selfie'."),
});
export type AiPoweredSigninInput = z.infer<typeof AiPoweredSigninInputSchema>;

const AiPoweredSigninOutputSchema = z.object({
  success: z.boolean().describe('Whether the sign-in was successful.'),
  userId: z.string().optional().describe('The ID of the authenticated user, if successful.'),
  message: z.string().describe('A message indicating the result of the sign-in attempt.'),
});
export type AiPoweredSigninOutput = z.infer<typeof AiPoweredSigninOutputSchema>;

export async function aiPoweredSignin(input: AiPoweredSigninInput): Promise<AiPoweredSigninOutput> {
  return aiPoweredSigninFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredSigninPrompt',
  input: {schema: AiPoweredSigninInputSchema},
  output: {schema: AiPoweredSigninOutputSchema},
  prompt: `You are an AI-powered authentication system.

  Your task is to verify the identity of a user based on their input and verification data.

  Here's the user input: {{{userInput}}}
  Verification data type: {{{verificationDataType}}}
  Verification data: {{#ifEquals verificationDataType "voice"}}{{media url=verificationData}}{{else ifEquals verificationDataType "selfie"}}{{media url=verificationData}}{{/ifEquals}}

  Analyze the provided information and determine if the user is who they claim to be.

  Respond with a JSON object containing the following fields:
  - success: true if the sign-in is successful, false otherwise.
  - userId: The ID of the authenticated user if successful, otherwise null.
  - message: A message indicating the result of the sign-in attempt.
  `,
  templateHelpers: {
    ifEquals: function (arg1: any, arg2: any, options: any) {
      return arg1 == arg2 ? options.fn(this) : options.inverse(this);
    },
  },
});

const aiPoweredSigninFlow = ai.defineFlow(
  {
    name: 'aiPoweredSigninFlow',
    inputSchema: AiPoweredSigninInputSchema,
    outputSchema: AiPoweredSigninOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

