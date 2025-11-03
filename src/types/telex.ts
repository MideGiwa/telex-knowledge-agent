/**
 * Telex.im A2A Protocol Types
 * Based on the A2A (Agent-to-Agent) protocol specification
 */

export interface TelexMessage {
  id: string;
  channelId: string;
  userId: string;
  content: string;
  timestamp: string;
  type?: string;
}

export interface TelexA2ARequest {
  message: TelexMessage;
  context?: {
    channelId: string;
    userId?: string;
    metadata?: Record<string, unknown>;
  };
}

export interface TelexA2AResponse {
  message: string;
  metadata?: Record<string, unknown>;
}

export interface TelexWorkflow {
  active: boolean;
  category: string;
  description: string;
  id: string;
  long_description: string;
  name: string;
  nodes: TelexWorkflowNode[];
  pinData: Record<string, unknown>;
  settings: {
    executionOrder: string;
  };
  short_description: string;
}

export interface TelexWorkflowNode {
  id: string;
  name: string;
  parameters: Record<string, unknown>;
  position: [number, number];
  type: string;
  typeVersion: number;
  url: string;
}

