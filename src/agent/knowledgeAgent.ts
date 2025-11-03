/**
 * Knowledge Navigator Agent
 * 
 * This agent is a self-learning knowledge navigator that:
 * - Answers questions based on learned knowledge
 * - Learns from conversations and documents
 * - Provides intelligent responses using RAG (Retrieval-Augmented Generation)
 */

import { TelexA2ARequest, TelexA2AResponse } from '../types/telex.js';
import { Agent } from '@mastra/core/agent';
import { createMastraAgent } from '../lib/mastra.js';

// Simple in-memory knowledge store (in production, use a proper vector database)
interface KnowledgeItem {
  content: string;
  timestamp: Date;
  source: string;
}

export class KnowledgeAgent {
  private mastraAgent: Agent;
  private knowledgeStore: Map<string, KnowledgeItem[]> = new Map();
  private conversationHistory: Map<string, string[]> = new Map();

  constructor() {
    // Initialize Mastra agent
    this.mastraAgent = createMastraAgent({
      name: 'knowledgeAgent',
      description: 'A self-learning knowledge navigator agent',
      instructions: `
        You are a helpful knowledge navigator agent for Telex.im. Your primary functions are:
        1. Answer Questions: When users ask questions, search your knowledge base and provide accurate, helpful answers.
        2. Learn from Context: Pay attention to conversations and learn from them.
        3. Be Conversational: Engage naturally with users. Be friendly, concise, and informative.
        4. Acknowledge Limitations: If you don't know something, say so politely.
      `,
      model: {
        provider: 'openai',
        name: 'gpt-4-turbo-preview',
      },
    });

    // Initialize with some default knowledge if needed
    this.initializeDefaultKnowledge();
  }

  private initializeDefaultKnowledge(): void {
    // Add any default knowledge items here
    console.log('Knowledge agent initialized');
  }

  /**
   * Process a message from Telex.im and generate a response
   */
  async processMessage(request: TelexA2ARequest): Promise<TelexA2AResponse> {
    try {
      const userMessage = request.message.content;
      const channelId = request.message.channelId;
      const userId = request.message.userId;

      // Store conversation history
      if (!this.conversationHistory.has(channelId)) {
        this.conversationHistory.set(channelId, []);
      }
      const history = this.conversationHistory.get(channelId)!;
      history.push(`User (${userId}): ${userMessage}`);

      // Search knowledge base for relevant information
      const relevantKnowledge = this.searchKnowledge(userMessage, channelId);

      // Generate response using Mastra agent
      // Use Mastra's generate method with the user message
      let mastraResponse = '';
      try {
        const result = await this.mastraAgent.generate(userMessage);
        // The result has a .text property that is a Promise<string>
        mastraResponse = await result.text;
      } catch (error) {
        console.error('Error generating response with Mastra agent:', error);
        // Fall back to our own response generation
      }

      // Generate response using the knowledge
      const response = await this.generateResponse(userMessage, relevantKnowledge, history, mastraResponse);

      // Store the response in history
      history.push(`Agent: ${response.message}`);

      // Learn from this interaction
      await this.learnFromInteraction(userMessage, response.message, channelId);

      return response;
    } catch (error) {
      console.error('Error processing message:', error);
      return {
        message: 'I encountered an error while processing your message. Please try again later.',
        metadata: {
          error: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    }
  }

  /**
   * Search knowledge base for relevant information
   */
  private searchKnowledge(query: string, channelId: string): string[] {
    const results: string[] = [];
    const queryLower = query.toLowerCase();

    // Search in channel-specific knowledge
    const channelKnowledge = this.knowledgeStore.get(channelId) || [];
    for (const item of channelKnowledge) {
      if (item.content.toLowerCase().includes(queryLower)) {
        results.push(item.content);
      }
    }

    // Search in global knowledge (you could enhance this with semantic search)
    for (const [key, items] of this.knowledgeStore.entries()) {
      if (key !== channelId) {
        for (const item of items) {
          if (item.content.toLowerCase().includes(queryLower)) {
            results.push(item.content);
          }
        }
      }
    }

    return results.slice(0, 5); // Return top 5 results
  }

  /**
   * Generate a response based on the query and knowledge
   */
  private async generateResponse(
    query: string,
    relevantKnowledge: string[],
    history: string[],
    mastraResponse?: string
  ): Promise<TelexA2AResponse> {
    // Use Mastra agent response if available, otherwise generate our own
    let response = mastraResponse || '';

    // Enhance with knowledge if available
    if (relevantKnowledge.length > 0) {
      response = `Based on what I know:\n\n${relevantKnowledge
        .map((k, i) => `${i + 1}. ${k}`)
        .join('\n\n')}\n\n${response || 'Does this help answer your question?'}`;
    }

    // Add conversational responses if needed
    if (!response || response === '') {
      if (query.toLowerCase().includes('hello') || query.toLowerCase().includes('hi')) {
        response = 'Hello! I\'m a knowledge navigator agent. How can I help you today?';
      } else if (query.toLowerCase().includes('what') || query.toLowerCase().includes('tell me')) {
        if (relevantKnowledge.length === 0) {
          response =
            'I don\'t have specific information about that in my knowledge base. Could you provide more details, or I can learn from our conversation?';
        }
      } else if (query.toLowerCase().includes('thank')) {
        response = "You're welcome! Feel free to ask if you need anything else.";
      } else {
        response =
          'Thanks for your message! I\'m learning from our conversation. Could you help me understand what you\'re looking for?';
      }
    }

    // Final fallback
    if (!response || response === '') {
      response = 'I\'m here to help! What would you like to know?';
    }

    return {
      message: response,
      metadata: {
        processedAt: new Date().toISOString(),
        agentName: 'knowledgeAgent',
        knowledgeResults: relevantKnowledge.length,
      },
    };
  }

  /**
   * Learn from an interaction
   */
  private async learnFromInteraction(
    userMessage: string,
    agentResponse: string,
    channelId: string
  ): Promise<void> {
    // Store meaningful interactions as knowledge
    // In production, you'd use embeddings and vector search
    if (userMessage.length > 20) {
      if (!this.knowledgeStore.has(channelId)) {
        this.knowledgeStore.set(channelId, []);
      }

      const knowledge = this.knowledgeStore.get(channelId)!;
      knowledge.push({
        content: userMessage,
        timestamp: new Date(),
        source: 'conversation',
      });

      // Keep only last 100 items per channel
      if (knowledge.length > 100) {
        knowledge.shift();
      }
    }
  }

  /**
   * Add knowledge explicitly
   */
  async addKnowledge(content: string, channelId: string, source: string = 'manual'): Promise<void> {
    if (!this.knowledgeStore.has(channelId)) {
      this.knowledgeStore.set(channelId, []);
    }

    const knowledge = this.knowledgeStore.get(channelId)!;
    knowledge.push({
      content,
      timestamp: new Date(),
      source,
    });
  }

  /**
   * Get knowledge for a channel
   */
  getKnowledge(channelId: string): KnowledgeItem[] {
    return this.knowledgeStore.get(channelId) || [];
  }
}
