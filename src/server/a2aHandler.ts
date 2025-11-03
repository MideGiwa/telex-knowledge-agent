/**
 * A2A Protocol Handler for Telex.im
 * 
 * Handles incoming requests from Telex.im following the A2A protocol
 */

import { Request, Response } from 'express';
import { TelexA2ARequest, TelexA2AResponse } from '../types/telex.js';
import { KnowledgeAgent } from '../agent/knowledgeAgent.js';

export class A2AHandler {
  private agent: KnowledgeAgent;

  constructor(agent: KnowledgeAgent) {
    this.agent = agent;
  }

  /**
   * Handle A2A protocol requests from Telex.im
   */
  async handleA2ARequest(req: Request, res: Response): Promise<void> {
    try {
      // Validate request body
      const request: TelexA2ARequest = req.body;

      if (!request.message || !request.message.content) {
        res.status(400).json({
          error: 'Invalid request: message and message.content are required',
        });
        return;
      }

      console.log(`Received A2A request from channel ${request.message.channelId}:`, {
        messageId: request.message.id,
        userId: request.message.userId,
        content: request.message.content.substring(0, 100),
      });

      // Process the message through the agent
      const response: TelexA2AResponse = await this.agent.processMessage(request);

      // Send response following A2A protocol
      res.status(200).json(response);

      console.log(`Sent A2A response for message ${request.message.id}`);
    } catch (error) {
      console.error('Error handling A2A request:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  /**
   * Health check endpoint
   */
  async healthCheck(_req: Request, res: Response): Promise<void> {
    res.status(200).json({
      status: 'healthy',
      agent: 'knowledgeAgent',
      timestamp: new Date().toISOString(),
    });
  }
}
