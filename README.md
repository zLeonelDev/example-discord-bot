# Example Discord Bot Template

A basic Discord bot template using [discord.js v14](https://discord.js.org/). Includes a command handler, event handler, and slash command deployment.

## Features

- **Command Handler:** Loads commands from the `commands/` directory.
- **Event Handler:** Loads event listeners from the `events/` directory.
- **Slash Commands:** Uses Discord Application Commands.
- **Command Deployment:** Deploy commands automatically on startup or separately using a script.
- **Environment Variables:** Uses `dotenv` to load configuration.
- **CommonJS:** Written in JavaScript using CommonJS modules.

## Requirements

- [Node.js](https://nodejs.org/) v16.11.0 or higher.
- A Discord application and bot token from the [Discord Developer Portal](https://discord.com/developers/applications).

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/zLeonelDev/example-discord-bot.git
   cd example-discord-bot
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file:

   ```bash
   cp .env.example .env
   ```

4. Open `.env` and configure your bot credentials.

## Configuration

The `.env` file requires the following variables:

```env
TOKEN=your_bot_token_here
CLIENT_ID=your_application_client_id_here
```

- `TOKEN`: Your Discord bot token.
- `CLIENT_ID`: Your Discord application ID.

## Usage

### Start the bot

```bash
npm start
```

This starts the bot and deploys its slash commands.

### Deploy commands

To deploy commands without starting the bot:

```bash
npm run deploy
```

## Project Structure

```text
.
├── commands/
├── events/
├── helpers/
│   └── deployCmds.js
├── .env.example
├── index.js
└── package.json
```

- `index.js`: Main entry point.
- `commands/`: Bot commands.
- `events/`: Discord event listeners.
- `helpers/`: Utility scripts.
- `.env`: Local environment configuration (not tracked by Git).

## Adding Commands

Create a new JavaScript file inside `commands/`. For example, `hello.js`:

```javascript
const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Greets the user"),

  async execute(interaction) {
    await interaction.reply("Hello there!");
  },
};
```

The command handler will load the file automatically.

## License

This project is available under the [MIT License](LICENSE).
