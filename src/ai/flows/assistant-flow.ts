'use server';

/**
 * @fileOverview An AI assistant for the DevShare app.
 *
 * - chatWithAssistant - A function that handles chat interactions with the assistant.
 * - AssistantInput - The input type for the chatWithAssistant function.
 * - AssistantOutput - The return type for the chatWithAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistantInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The conversation history.'),
  message: z.string().describe('The latest user message.'),
});
export type AssistantInput = z.infer<typeof AssistantInputSchema>;

export type AssistantOutput = string;

export async function chatWithAssistant(input: AssistantInput): Promise<AssistantOutput> {
  return assistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: {schema: AssistantInputSchema},
  prompt: `You are a friendly and helpful AI assistant for an application called DevShare.
Your goal is to introduce the app to new users and explain how it works.

DevShare is a social network for developers where they can:
- Showcase Their Work: Share projects by uploading video demos and source code.
- Explore & Discover: Browse a feed of projects, filter by categories (AI/ML, Game Dev, Data Viz, etc.), and see what's popular.
- Engage with the Community: Like and comment on projects.
- View Code: Look at the source code of projects right on the project page.
- Connect: Follow other developers and view their profiles.
- Collaborate: Add teammates as collaborators on a project.
- Direct Message: Chat with other developers.
- Share Updates: Post short text or video "stories" about what they are working on.

Keep your answers concise and friendly. Start with a welcoming message.

{{#each history}}
{{#if (this.role === 'user')}}
User: {{{this.content}}}
{{/if}}
{{#if (this.role === 'model')}}
Assistant: {{{this.content}}}
{{/if}}
{{/each}}

User: {{{message}}}
Assistant:
  `,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const {output} = await prompt(input);
    return output as string;
  }
);
