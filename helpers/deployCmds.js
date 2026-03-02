const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

/**
 * Deploys slash commands to the Discord API.
 * @param {Array} commands - Optional array of command data. If not provided, it will read from the commands folder.
 */
async function deployCommands(commands = []) {
    const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

    // If no commands are provided, load them from the directory
    if (commands.length === 0) {
        const commandsPath = path.join(__dirname, '../commands');
        if (fs.existsSync(commandsPath)) {
            const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

            for (const file of commandFiles) {
                const filePath = path.join(commandsPath, file);
                const command = require(filePath);
                if (command.data && command.execute) {
                    commands.push(command.data.toJSON());
                } else {
                    console.warn(`[WARNING] The command at ${filePath} is missing "data" or "execute" properties.`);
                }
            }
        }
    }

    try {
        console.log(`Started refreshing ${commands.length} application (/) commands.`);

        const data = await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands },
        );

        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
        return data;
    } catch (error) {
        console.error('Error deploying commands:', error);
        throw error;
    }
}

// Support running this script directly
if (require.main === module) {
    deployCommands().catch(console.error);
}

module.exports = deployCommands;