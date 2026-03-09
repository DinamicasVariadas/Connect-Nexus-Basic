
'use server';
/**
 * @fileOverview An AI agent that suggests the next most relevant learning module based on user progress.
 *
 * - aiSuggestNextModule - A function that handles the module suggestion process.
 * - AISuggestNextModuleInput - The input type for the aiSuggestNextModule function.
 * - AISuggestNextModuleOutput - The return type for the aiSuggestNextModule function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ALL_MODULE_NAMES = [
  '+70 Dinâmicas de Vôlei',
  '40 Dinâmicas de vôlei de areia',
  'Plano Semanal de Treinos',
  'Guia de Correções Rápidas',
  'Combinações Estratégicas',
];

const AISuggestNextModuleInputSchema = z.object({
  completedModuleNames: z
    .array(z.string())
    .describe('A list of module names the user has already completed.'),
});
export type AISuggestNextModuleInput = z.infer<
  typeof AISuggestNextModuleInputSchema
>;

const AISuggestNextModuleOutputSchema = z.object({
  suggestedModuleName: z.string().describe('The name of the suggested module.'),
  reason: z
    .string()
    .describe('A brief explanation of why this module is suggested.'),
});
export type AISuggestNextModuleOutput = z.infer<
  typeof AISuggestNextModuleOutputSchema
>;

export async function aiSuggestNextModule(
  input: AISuggestNextModuleInput
): Promise<AISuggestNextModuleOutput> {
  return aiSuggestNextModuleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextModulePrompt',
  input: { schema: AISuggestNextModuleInputSchema },
  output: { schema: AISuggestNextModuleOutputSchema },
  prompt: `You are an AI assistant designed to suggest the next most relevant training module for a volleyball coach or athlete.

Here are all available modules: ${JSON.stringify(ALL_MODULE_NAMES)}

The user has already completed the following modules: {{{completedModuleNames}}}

Based on the completed modules and the logical progression of professional volleyball training, suggest the single most relevant next module for the user to pursue. Do not suggest a module that has already been completed.

Provide the suggested module name and a brief reason for your recommendation in Portuguese.

Example Output:
{
  "suggestedModuleName": "Plano Semanal de Treinos",
  "reason": "Como você já dominou as mais de 70 dinâmicas, o próximo passo lógico é organizar seus treinos semanais com modelos prontos para aplicar esse conhecimento."
}`,
});

const aiSuggestNextModuleFlow = ai.defineFlow(
  {
    name: 'aiSuggestNextModuleFlow',
    inputSchema: AISuggestNextModuleInputSchema,
    outputSchema: AISuggestNextModuleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
