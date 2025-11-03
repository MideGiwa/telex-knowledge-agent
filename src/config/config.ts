import { config } from 'dotenv';

config();

export interface AppConfig {
  port: number;
  telexChannelId: string;
  a2aEndpoint: string;
  supabaseUrl?: string;
  supabaseServiceKey?: string;
}

export const appConfig: AppConfig = {
  port: parseInt(process.env.PORT || '3000', 10),
  telexChannelId: process.env.TELEX_CHANNEL_ID || '',
  a2aEndpoint: process.env.A2A_ENDPOINT || '/a2a/agent/knowledgeAgent',
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY,
};

export function validateConfig(): void {
  if (!appConfig.telexChannelId) {
    throw new Error('TELEX_CHANNEL_ID is required');
  }
  // Mastra doesn't require its own API key, but the LLM provider (Google Gemini) does
  // The GOOGLE_GENERATIVE_AI_API_KEY will be automatically picked up by Mastra from environment variables
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    throw new Error('GOOGLE_GENERATIVE_AI_API_KEY is required. Get it from https://aistudio.google.com/app/apikey');
  }
}

