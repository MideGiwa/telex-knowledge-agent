# Telex Mastra Knowledge Agent

A self-learning knowledge navigator agent for Telex.im built with TypeScript and Mastra framework. This agent learns from conversations and provides intelligent responses based on accumulated knowledge.

## Features

- 🤖 **Smart Agent**: Self-learning knowledge navigator that learns from conversations
- 💬 **Telex.im Integration**: Full A2A protocol support for Telex.im platform
- 🔍 **Knowledge Search**: Intelligent search through learned information
- 📚 **Learning System**: Continuously learns from user interactions
- 🚀 **TypeScript**: Fully typed with TypeScript for better developer experience

## Architecture

```
telex-mastra-agent/
├── src/
│   ├── agent/           # Agent logic and knowledge management
│   ├── server/          # Express server and A2A handlers
│   ├── types/           # TypeScript type definitions
│   ├── config/          # Configuration management
│   └── index.ts         # Entry point
├── workflow.json        # Telex.im workflow configuration
└── package.json        # Dependencies
```

## Setup

### Prerequisites

- Node.js 18+ and npm
- A Telex.im account and channel ID
- Mastra API key (if using Mastra cloud services)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Configure your `.env` file:
```env
TELEX_CHANNEL_ID=your-channel-id-here
MASTRA_API_KEY=your-mastra-api-key-here
PORT=3000
A2A_ENDPOINT=/a2a/agent/knowledgeAgent
```

### Building

```bash
npm run build
```

### Running

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## Telex.im Integration

### Workflow Configuration

The `workflow.json` file contains the workflow configuration for Telex.im. To use this agent:

1. Update the `url` field in `workflow.json` with your deployed endpoint
2. Import the workflow JSON into your Telex.im workspace
3. Activate the workflow

Example workflow URL:
```json
{
  "url": "https://your-domain.com/a2a/agent/knowledgeAgent"
}
```

### A2A Protocol

The agent implements the A2A (Agent-to-Agent) protocol for Telex.im:

**Request Format:**
```json
{
  "message": {
    "id": "message-id",
    "channelId": "channel-id",
    "userId": "user-id",
    "content": "User's message",
    "timestamp": "2024-01-01T00:00:00Z"
  },
  "context": {
    "channelId": "channel-id",
    "metadata": {}
  }
}
```

**Response Format:**
```json
{
  "message": "Agent's response",
  "metadata": {
    "processedAt": "2024-01-01T00:00:00Z",
    "agentName": "knowledgeAgent"
  }
}
```

## How It Works

1. **Message Reception**: Receives messages from Telex.im via A2A protocol
2. **Knowledge Search**: Searches accumulated knowledge for relevant information
3. **Response Generation**: Generates intelligent responses based on knowledge and context
4. **Learning**: Stores meaningful interactions for future reference
5. **Response Delivery**: Sends response back to Telex.im channel

## Agent Behavior

The knowledge agent:
- Answers questions based on learned information
- Learns from conversations automatically
- Maintains conversation context
- Provides helpful responses even when knowledge is limited
- Acknowledges limitations gracefully

## Development

### Project Structure

- `src/agent/`: Agent logic, knowledge management
- `src/server/`: Express server, A2A handlers, routes
- `src/types/`: TypeScript type definitions for Telex.im protocol
- `src/config/`: Configuration management

### Adding Features

1. **Enhanced Knowledge Storage**: Integrate with vector databases (Pinecone, Weaviate, etc.)
2. **LLM Integration**: Connect to OpenAI, Anthropic, or other LLM providers
3. **RAG Implementation**: Implement proper Retrieval-Augmented Generation
4. **Persistent Storage**: Add database for knowledge persistence

## Testing

View agent interactions:
```
https://api.telex.im/agent-logs/{channel-id}.txt
```

Replace `{channel-id}` with your Telex.im channel ID.

## Deployment

### Railway

1. Connect your repository to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on push

### Other Platforms

The application is a standard Node.js application and can be deployed to:
- Vercel
- Netlify
- AWS Lambda
- Google Cloud Run
- Any Node.js hosting platform

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

