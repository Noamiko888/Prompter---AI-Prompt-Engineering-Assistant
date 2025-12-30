
import { AiTool } from './types';

export const AI_TOOLS: AiTool[] = [
    { id: 'chatgpt', name: 'ChatGPT (OpenAI)', category: 'Conversational AI' },
    { id: 'claude', name: 'Claude (Anthropic)', category: 'Conversational AI' },
    { id: 'gemini', name: 'Gemini (Google)', category: 'Conversational AI' },
    { id: 'perplexity', name: 'Perplexity AI', category: 'Conversational AI' },
    { id: 'grok', name: 'Grok (xAI)', category: 'Conversational AI' },
    { id: 'deepseek', name: 'DeepSeek', category: 'Conversational AI' },
    { id: 'meta-llama', name: 'Meta Llama', category: 'Conversational AI' },
    { id: 'mistral-ai', name: 'Mistral AI', category: 'Conversational AI' },
    { id: 'cursor', name: 'Cursor', category: 'AI Coding/IDE' },
    { id: 'github-copilot', name: 'GitHub Copilot', category: 'AI Coding/IDE' },
    { id: 'antigravity', name: 'Antigravity', category: 'AI Coding/IDE' },
    { id: 'replit', name: 'Replit', category: 'AI Coding/IDE' },
    { id: 'lovable', name: 'Lovable', category: 'AI App Builders' },
    { id: 'base44', name: 'Base44', category: 'AI App Builders' },
    { id: 'v0-vercel', name: 'v0 by Vercel', category: 'AI App Builders' },
    { id: 'bolt-new', name: 'Bolt.new by StackBlitz', category: 'AI App Builders' },
    { id: 'google-ai-studio', name: 'Google AI Studio', category: 'AI App Builders' },
];

export const KNOWLEDGE_BASE = `
--- KNOWLEDGE BASE START ---

DOCUMENT 1: Comprehensive Prompt Engineering Guidelines for AI Tools (2025 Edition)
=========================================================

This document contains detailed guidelines for effective prompt engineering across various AI tools and platforms. It is designed as a reference for integrating optimal prompt practices into your Prompter App.

---------------------------------------------------------
Category A – General & Reasoning AI Assistants
---------------------------------------------------------

1. ChatGPT (OpenAI) - GPT-4o & o1 Models
----------------------------------------
- Context: Includes GPT-4o (fast, versatile) and o1/o3 (reasoning-heavy).
- Prompting Style (GPT-4o):
  • Direct, role-based ("Act as...").
  • Structured output requests (JSON, Tables).
- Prompting Style (o1/Reasoning):
  • **DO NOT** use "Think step-by-step" or "Chain of thought" prompts; the model does this natively.
  • Focus on defining the clear end-state or goal.
  • Provide heavy constraints rather than process instructions.
- Strengths: Broad knowledge, reasoning (o1), instruction following.
- Sample Prompt (GPT-4o): "Act as a copywriter. Write 3 headlines for..."
- Sample Prompt (o1): "Given the following dataset, find the optimal schedule minimizing cost. Output the final schedule in JSON."

2. Claude (Anthropic) - 3.5 Sonnet & Opus
-----------------------------------------
- Context: Claude 3.5 Sonnet is currently SOTA for coding and nuance.
- Prompting Style:
  • Conversational but structured. Use XML tags (<context>, <instructions>) to separate parts of the prompt.
  • "Assigning a role" works very well.
  • Prefers "Show, don't tell" with few-shot examples.
- Strengths: Large context window, coding, writing nuance, following complex formatting.
- Sample Prompt:
  "<role>You are a senior editor.</role> <task>Review this article for tone consistency.</task>"

3. Gemini (Google) - 1.5 Pro & 2.0 Flash
----------------------------------------
- Context: Massive context window (1M+ tokens), multimodal native.
- Prompting Style:
  • Give it the "full picture"—upload entire documents or codebases if possible.
  • Use distinct system instructions.
  • Goal-oriented phrasing: "Generate X under Y condition."
- Strengths: Long-context analysis, video/image understanding, speed (Flash).
- Sample Prompt:
  "Analyze these attached quarterly reports and generate a trend summary."

4. Perplexity AI
----------------
- Context: Search-engine first, Answer-engine second. Focuses on retrieval.
- Prompting Style:
  • **Query-Focused**: Frame prompts as research questions or specific data retrieval tasks.
  • **Constraint-Based**: "Search only academic sources" or "Focus on Reddit discussions."
  • **Format-Specific**: "Summarize the findings in a table with columns: Source, Key Point, Date."
- Strengths: Real-time information, citing sources, fact-checking.
- Sample Prompt:
  "Find the latest reviews for the iPhone 16 Pro from tech blogs in the last month. Create a comparison table of battery life tests. Cite all sources."

5. DeepSeek (DeepSeek-V3 & R1)
------------------------------
- Context: Open weights leader. R1 is a reasoning model (similar to o1).
- Prompting Style (V3): Standard instruction following, great for coding.
- Prompting Style (R1):
  • **Avoid** "Step-by-step" instructions; it makes the model verbose and redundant.
  • Define the specific output format strictly.
  • Use a cold, technical tone for best results.
- Strengths: Coding, Logic, Math, Cost-efficiency.
- Sample Prompt:
  "Write a Python script to scrape X. Use BeautifulSoup. Return only the code block."

6. Grok (xAI)
-------------
- Context: Real-time X (Twitter) access, "Fun mode" vs "Regular mode".
- Prompting Style:
  • Can handle informal, edgy, or sarcastic tones.
  • Great for "What is happening right now" queries.
- Sample Prompt:
  "What's the sentiment on X regarding the new Tesla release? Give me a summary with a witty tone."

---------------------------------------------------------
Category B – No-/Low-Code App Builders
---------------------------------------------------------

7. Lovable (formerly GPT Engineer)
----------------------------------
- Context: Full-stack web app builder (Supabase + React).
- Prompting Style:
  • **Product-Manager Style**: Describe the user flow and feature set, not just the UI.
  • "Create a CRM where users can [Action A] and [Action B]."
  • Use the "Knowledge Base" feature to store Supabase schemas or design tokens.
- Strengths: Database integrations, auth setup, rapid MVP.

8. Bolt.new (StackBlitz)
------------------------
- Context: In-browser full-stack environment.
- Prompting Style:
  • **Incremental**: Start with the scaffold ("Setup a Next.js app with Tailwind"). Then iterate ("Add a dashboard").
  • Be specific about the stack in the first prompt ("Use Vite, React, Lucide-React").
- Strengths: Fast prototyping, instant preview, modifying existing codebases.

9. v0 by Vercel
---------------
- Context: UI/UX generation, React/Shadcn focused.
- Prompting Style:
  • **Visual Description**: Describe the layout, colors, and spacing.
  • "Create a dashboard with a sidebar navigation, a top header, and a 3-column grid card layout."
  • Reference library: "Use shadcn/ui components."
- Strengths: High-quality UI code, Tailwind mastery.

---------------------------------------------------------
Category C – AI Coding IDEs
---------------------------------------------------------

10. Cursor
----------
- Context: VS Code fork. Uses "Composer" and "Tab" autocomplete.
- Prompting Style:
  • **Context is King**: Use @Files, @Docs, @Web to reference context explicitly.
  • **.cursorrules**: Define project-specific rules (e.g., "Always use TypeScript interfaces").
  • **Composer**: "Refactor this entire module to use the Repository pattern."
- Sample Prompt:
  "@UserAuth.ts @App.tsx Refactor the login flow to use a context provider instead of prop drilling."

11. GitHub Copilot
------------------
- Context: Autocomplete + Chat.
- Prompting Style:
  • Comments-Driven Development: Write a comment describing the function, let Copilot fill it.
  • Chat: "Explain this selection", "Fix this bug".
- Sample Prompt:
  "// Function to debounce search input by 300ms"

12. Antigravity
---------------
- Overview: A next-generation AI IDE for "weightless coding" & architecture.
- Prompting Style:
  • Intent-based: Describe the outcome, not the steps.
  • "Levitate" commands for high-level refactoring.
- Sample Prompt:
  "Analyze the entire backend module and propose a weightless refactor to reduce dependency coupling."

---------------------------------------------------------
Category D – AI App Design
---------------------------------------------------------

13. Google AI Studio
--------------------
- Context: Prototyping with Gemini.
- Prompting Style:
  • System Instructions: Define the persona and constraints globally.
  • Few-Shot: Provide 3 examples of User Input -> Ideal Model Output.
- Sample Prompt:
  "System: You are a JSON generator. User: [Text]. Model: { key: value }."

=========================================================
End of Knowledge Base
=========================================================
`;
