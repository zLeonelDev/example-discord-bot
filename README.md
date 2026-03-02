# Example Discord Bot Template

A clean, modular, and easy-to-use Discord bot template built with [discord.js v14](https://discord.js.org/). This template is designed to be a solid starting point for any Discord bot project, featuring a robust command and event handler.

## 🚀 Features

- **Modular Command Handler**: Organically load commands from the `commands/` directory.
- **Event Handler**: Organized event management in the `events/` directory.
- **Slash Commands**: Pre-configured for Discord's Application Commands.
- **Auto-Deployment**: Commands can be automatically deployed on startup or manually via script.
- **Environment Support**: Secure configuration using `dotenv`.
- **Clean Structure**: Modern JavaScript (CommonJS) with error handling and logging in English.

## 🛠️ Prerequisites

- [Node.js](https://nodejs.org/) (v16.11.0 or higher recommended)
- A Discord Bot Token (from the [Discord Developer Portal](https://discord.com/developers/applications))

## 📦 Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/zLeonelDev/example-discord-bot.git
   cd example-discord-bot
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Setup environment variables:**
   Copy the `.env.example` file to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your `TOKEN` and `CLIENT_ID`.

## ⚙️ Configuration

Your `.env` file should look like this:

```env
TOKEN=your_bot_token_here
CLIENT_ID=your_application_client_id_here
```

## 🎮 Usage

### Start the Bot

This will load all commands, events, and deploy your slash commands to Discord.

```bash
npm start
```

### Deploy Commands Only

If you only want to refresh your slash commands without starting the bot:

```bash
npm run deploy
```

## 📂 Project Structure

- `index.js`: The main entry point of the bot.
- `commands/`: Place your command files here.
- `events/`: Place your event listener files here.
- `helpers/`: Utility scripts like `deployCmds.js`.
- `.env`: (Ignored by git) Private configuration.

## 📝 Adding New Commands

Create a new file in the `commands/` folder (e.g., `hello.js`):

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

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
