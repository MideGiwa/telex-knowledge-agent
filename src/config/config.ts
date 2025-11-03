import { config } from 'dotenv';

config();

export interface AppConfig {
  port: number;
  telexChannelId: string;
  mastraApiKey: string;
  a2aEndpoint: string;
  supabaseUrl?: string;
  supabaseServiceKey?: string;
}

export const appConfig: AppConfig = {
  port: parseInt(process.env.PORT || '3000', 10),
  telexChannelId: process.env.TELEX_CHANNEL_ID || '',
  mastraApiKey: process.env.MASTRA_API_KEY || '',
  a2aEndpoint: process.env.A2A_ENDPOINT || '/a2a/agent/knowledgeAgent',
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY,
};

export function validateConfig(): void {
  if (!appConfig.telexChannelId) {
    throw new Error('TELEX_CHANNEL_ID is required');
  }
  if (!appConfig.mastraApiKey) {
    throw new Error('MASTRA_API_KEY is required');
  }
}

