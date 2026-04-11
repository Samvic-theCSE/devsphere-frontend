'use server';
/**
 * @fileOverview A Genkit flow for generating comprehensive test cases for provided code.
 *
 * - generateTests - A function that generates test cases for given code.
 * - GenerateTestsInput - The input type for the generateTests function.
 * - GenerateTestsOutput - The return type for the generateTests function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateTestsInputSchema = z.object({
  code: z
    .string()
    .describe('The source code for which to generate test cases.'),
  language: z
    .string()
    .describe(
      'The programming language of the provided code (e.g., "TypeScript", "JavaScript", "Python").'
    ),
  description: z
    .string()
    .optional()
    .describe(
      'An optional description or requirements for the code, to guide test case generation.'
    ),
});
export type GenerateTestsInput = z.infer<typeof GenerateTestsInputSchema>;

const GenerateTestsOutputSchema = z.object({
  testCases: z
    .string()
    .describe(
      'The generated comprehensive test cases as a string, suitable for the specified programming language.'
    ),
  testFramework: z
    .string()
    .optional()
    .describe(
      'The name of the test framework used or suggested for the generated test cases.'
    ),
});
export type GenerateTestsOutput = z.infer<typeof GenerateTestsOutputSchema>;

export async function generateTests(
  input: GenerateTestsInput
): Promise<GenerateTestsOutput> {
  return generateTestsFlow(input);
}

const generateTestsPrompt = ai.definePrompt({
  name: 'generateTestsPrompt',
  input: { schema: GenerateTestsInputSchema },
  output: { schema: GenerateTestsOutputSchema },
  prompt: `You are an expert software engineer specializing in writing comprehensive and effective unit and integration tests. Your task is to generate test cases for the provided code.\n\nConsider edge cases, typical use cases, and error handling. Ensure the tests are idiomatic for the given programming language and suggest an appropriate testing framework if applicable.\n\nCode Language: {{{language}}}\n{{#if description}}\nDescription/Requirements: {{{description}}}\n{{/if}}\n\nCode:\n\n\`\`\`{{{language}}}\n{{{code}}}\n\`\`\`\n\nGenerate the test cases in a single code block. Ensure the test cases cover all major functionalities and potential failure points of the provided code.`,
});

const generateTestsFlow = ai.defineFlow(
  {
    name: 'generateTestsFlow',
    inputSchema: GenerateTestsInputSchema,
    outputSchema: GenerateTestsOutputSchema,
  },
  async (input) => {
    const { output } = await generateTestsPrompt(input);
    return output!;
  }
);
