/**
 * Main Entry Point for Telex Mastra Agent
 */

import { Server } from './server/server.js';

async function main() {
  try {
    console.log('Starting Telex Mastra Knowledge Agent...');
    
    const server = new Server();
    server.start();
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();

