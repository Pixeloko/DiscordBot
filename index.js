const { Client, Events, GatewayIntentBits } = require('discord.js');
const { token } = require('./config.json');
const meme = require('./meme.js'); // Assurez-vous que meme.js exporte un tableau ou une chaîne

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ] 
});

client.once(Events.ClientReady, c => {
    console.log(`Bot opérationnel ! Logged in as ${c.user.tag}`);
});

client.on("messageCreate", message => {
    if(message.author.bot) return;

    if(message.content === "hello"){
        message.reply("hello you !");
    }

    if(message.content === "meme"){
        // Si meme.js exporte une chaîne simple
        message.reply(meme);

        // Si meme.js exporte un tableau de memes :
        // message.reply(meme[Math.floor(Math.random() * meme.length)]);
    }
});

client.login(token);
