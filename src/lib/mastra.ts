/**
 * Mastra Agent Wrapper
 * 
 * Wraps Mastra framework for use in the Telex agent
 * This uses Mastra's Agent class to create a knowledge navigator agent
 */

import { Agent } from '@mastra/core/agent';

export interface AgentConfig {
  name: string;
  description: string;
  instructions: string;
  model?: {
    provider: string;
    name: string;
  };
}

/**
 * Create and configure a Mastra agent
 * This creates a Mastra Agent instance that will be used for generating responses
 */
export function createMastraAgent(config: AgentConfig): Agent {
  // Create a Mastra agent with the specified configuration
  // Mastra supports magic string format: 'provider/model-name'
  const modelString = config.model
    ? `${config.model.provider}/${config.model.name}`
    : 'google/gemini-1.5-pro';

  const agent = new Agent({
    name: config.name,
    instructions: config.instructions,
    model: modelString,
  });

  return agent;
}
