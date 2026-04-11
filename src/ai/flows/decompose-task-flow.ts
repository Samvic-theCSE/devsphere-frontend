'use server';
/**
 * @fileOverview This file implements a Genkit flow for decomposing high-level development tasks into discrete sub-tasks.
 *
 * - decomposeTask - A function that handles the task decomposition process.
 * - DecomposeTaskInput - The input type for the decomposeTask function.
 * - DecomposeTaskOutput - The return type for the decomposeTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DecomposeTaskInputSchema = z.object({
  task: z.string().describe('A high-level development task or project requirement.'),
});
export type DecomposeTaskInput = z.infer<typeof DecomposeTaskInputSchema>;

const SubTaskSchema = z.object({
  name: z.string().describe('A concise name for the sub-task.'),
  description: z
    .string()
    .describe('A detailed description of what needs to be done for this sub-task.'),
});

const DecomposeTaskOutputSchema = z.object({
  subTasks: z
    .array(SubTaskSchema)
    .describe('A list of discrete, executable sub-tasks derived from the main task.'),
});
export type DecomposeTaskOutput = z.infer<typeof DecomposeTaskOutputSchema>;

export async function decomposeTask(input: DecomposeTaskInput): Promise<DecomposeTaskOutput> {
  return decomposeTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'decomposeTaskPrompt',
  input: {schema: DecomposeTaskInputSchema},
  output: {schema: DecomposeTaskOutputSchema},
  prompt: `You are an expert AI assistant specialized in software development and project management.
Your goal is to break down a high-level development task into a list of discrete, actionable sub-tasks.
Each sub-task should be clear, concise, and executable by specialized AI agents.

Here is the high-level development task:
Task: {{{task}}}

Carefully analyze the task and identify all necessary steps, modules, or features that need to be implemented.
For each sub-task, provide a 'name' and a 'description'. Ensure the descriptions are detailed enough for an agent to understand and execute.

Output the result as a JSON array of sub-tasks.

`,
});

const decomposeTaskFlow = ai.defineFlow(
  {
    name: 'decomposeTaskFlow',
    inputSchema: DecomposeTaskInputSchema,
    outputSchema: DecomposeTaskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
