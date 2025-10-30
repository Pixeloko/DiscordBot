
const { Client, Events, GatewayIntentBits, EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { token } = require('./config.json');
const { MessageEmbed } = require('discord.js');

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ] 
});

client.on("ready", () => {
    console.log("bot opérationnel");
});

client.once(Events.ClientReady, c => {
	console.log(`Ready! Logged in as ${c.user.tag}`);
});

client.on("messageCreate", message => {
    console.log(message);
    if(message.content === "tg"){
        message.reply("oh hé");
    }
});

module.imports = meme.js {
client.on("messageCreate", message => {
    console.log(message);
    if(message.content === "meme"){
        message.reply(meme.js);
    }
});
}



client.login(token);