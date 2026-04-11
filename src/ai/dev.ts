import { config } from 'dotenv';
config();

import '@/ai/flows/provide-debugging-insights-flow.ts';
import '@/ai/flows/decompose-task-flow.ts';
import '@/ai/flows/generate-tests-flow.ts';