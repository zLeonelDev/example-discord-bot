const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong!'),
    async execute(interaction) {
        const sent = await interaction.reply({ content: 'Calculating...', fetchReply: true });
        const roundTrip = sent.createdTimestamp - interaction.createdTimestamp;
        const wsHeartbeat = interaction.client.ws.ping;

        await interaction.editReply(
            `**Pong!**\n` +
            `Latency: **${roundTrip}ms**\n` +
            `API: **${wsHeartbeat}ms**`
        );
    },
};
