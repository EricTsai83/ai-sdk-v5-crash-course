// Requires an OPENAI_API_KEY environment variable in .env
import { openai } from '@ai-sdk/openai';

// Requires a GOOGLE_GENERATIVE_AI_API_KEY environment variable in .env
import { google } from '@ai-sdk/google';

// Requires an ANTHROPIC_API_KEY environment variable in .env
import { anthropic } from '@ai-sdk/anthropic';

// use local lmstudio model
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

// const lmstudio = createOpenAICompatible({
//   name: 'lmstudio',
//   baseURL: 'http://localhost:1234/v1',
// });

// const model = lmstudio('gpt-oss-20b');

const model = openai('gpt-4o-mini');

console.dir(model, { depth: null });
