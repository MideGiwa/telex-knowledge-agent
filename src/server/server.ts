/**
 * Express Server for Telex.im A2A Integration
 */

import express, { Express, Request, Response } from 'express';
import { appConfig, validateConfig } from '../config/config.js';
import { KnowledgeAgent } from '../agent/knowledgeAgent.js';
import { A2AHandler } from './a2aHandler.js';

export class Server {
  private app: Express;
  private agent: KnowledgeAgent;
  private handler: A2AHandler;

  constructor() {
    this.app = express();
    this.agent = new KnowledgeAgent();
    this.handler = new A2AHandler(this.agent);

    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    // Parse JSON bodies
    this.app.use(express.json());

    // Request logging
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });

    // CORS headers (if needed)
    this.app.use((req, res, next) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      if (req.method === 'OPTIONS') {
        res.sendStatus(200);
      } else {
        next();
      }
    });
  }

  private setupRoutes(): void {
    // Health check
    this.app.get('/health', (req, res) => {
      this.handler.healthCheck(req, res);
    });

    // A2A endpoint
    this.app.post(appConfig.a2aEndpoint, (req, res) => {
      this.handler.handleA2ARequest(req, res);
    });

    // Root endpoint
    this.app.get('/', (req: Request, res: Response) => {
      res.json({
        service: 'Telex Mastra Agent',
        version: '1.0.0',
        endpoints: {
          health: '/health',
          a2a: appConfig.a2aEndpoint,
        },
      });
    });
  }

  public start(): void {
    validateConfig();

    const port = appConfig.port;

    this.app.listen(port, () => {
      console.log(`
╔═══════════════════════════════════════════════════════════╗
║     Telex Mastra Knowledge Agent Server                   ║
║     Listening on port ${port}                              ║
║     A2A Endpoint: ${appConfig.a2aEndpoint}                  ║
╚═══════════════════════════════════════════════════════════╝
      `);
    });
  }
}

