const { Events, ActivityType } = require('discord.js');
const deployCommands = require('../helpers/deployCmds');

module.exports = {
  name: Events.ClientReady,
  once: true,
  async execute(client) {
    console.log(`Bot logged in as ${client.user.tag}`);

    // Set bot status
    client.user.setActivity('Discord Bot Template', { type: ActivityType.Playing });

    // Deploy commands on startup (Global)
    try {
      // Collect command data from loaded commands to deploy
      const commandsData = client.commands.map(cmd => cmd.data.toJSON());
      await deployCommands(commandsData);
    } catch (error) {
      console.error('Failed to deploy commands on startup:', error);
    }
  },
};