'use server';
/**
 * @fileOverview This file implements a Genkit flow that analyzes test results and generated code to provide debugging insights and potential fixes.
 *
 * - provideDebuggingInsights - A function that takes test results and generated code to offer debugging insights.
 * - ProvideDebuggingInsightsInput - The input type for the provideDebuggingInsights function.
 * - ProvideDebuggingInsightsOutput - The return type for the provideDebuggingInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideDebuggingInsightsInputSchema = z.object({
  testResults: z.string().describe('Detailed test results, including failures, errors, and stack traces.'),
  generatedCode: z.string().describe('The full generated code that was tested.'),
});
export type ProvideDebuggingInsightsInput = z.infer<typeof ProvideDebuggingInsightsInputSchema>;

const ProvideDebuggingInsightsOutputSchema = z.object({
  debuggingInsights: z.string().describe('Detailed analysis of the root causes of test failures, including specific lines of code or logical errors.'),
  potentialFixes: z.string().describe('Actionable suggestions and code modifications to resolve the identified issues.'),
});
export type ProvideDebuggingInsightsOutput = z.infer<typeof ProvideDebuggingInsightsOutputSchema>;

export async function provideDebuggingInsights(input: ProvideDebuggingInsightsInput): Promise<ProvideDebuggingInsightsOutput> {
  return provideDebuggingInsightsFlow(input);
}

const provideDebuggingInsightsPrompt = ai.definePrompt({
  name: 'provideDebuggingInsightsPrompt',
  input: {schema: ProvideDebuggingInsightsInputSchema},
  output: {schema: ProvideDebuggingInsightsOutputSchema},
  prompt: `You are an expert software engineer and debugger. Your task is to analyze failing test results and the corresponding generated code.

Based on the provided test results and code, identify the root causes of the failures, provide detailed debugging insights, and suggest concrete potential fixes.

Test Results:
{{{testResults}}}

Generated Code:
\`\`\`
{{{generatedCode}}}
\`\`\`

Provide your analysis and suggested fixes in the following format:
`,
});

const provideDebuggingInsightsFlow = ai.defineFlow(
  {
    name: 'provideDebuggingInsightsFlow',
    inputSchema: ProvideDebuggingInsightsInputSchema,
    outputSchema: ProvideDebuggingInsightsOutputSchema,
  },
  async input => {
    const {output} = await provideDebuggingInsightsPrompt(input);
    return output!;
  }
);
