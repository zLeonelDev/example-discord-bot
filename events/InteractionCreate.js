const { Events } = require('discord.js');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    // Handle Slash Commands
    if (interaction.isChatInputCommand()) {
      const command = interaction.client.commands.get(interaction.commandName);

      if (!command) {
        console.warn(`Command not found: ${interaction.commandName}`);
        return;
      }

      try {
        await command.execute(interaction, interaction.client);
      } catch (error) {
        console.error(`Error executing command ${interaction.commandName}:`, error);

        const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };

        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(errorMessage);
        } else {
          await interaction.reply(errorMessage);
        }
      }
      return;
    }

    // Handle other interaction types (buttons, select menus, etc.) here
  },
};