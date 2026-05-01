const express = require('express');
const { Client } = require('discord.js-selfbot-v13');
const app = express();
const port = process.env.PORT || 7860;

const client = new Client({ 
    checkUpdate: false,
    patchVoice: false // Hugging Face par voice ki zaroorat nahi
});

const token = process.env.TOKEN;
const channelId = process.env.CHANNEL_ID;

client.on('ready', () => {
    console.log(`✅ Bot Started: ${client.user.tag}`);
    
    // Farming Loop
    setInterval(() => {
        const channel = client.channels.cache.get(channelId);
        if (channel) {
            channel.send('owo h');
            setTimeout(() => {
                channel.send('owo w');
            }, 15000); 
        }
    }, 25000); 
});

// Login error handling
if (token) {
    client.login(token).catch(err => {
        console.error("❌ Login Failed Error Details:");
        console.error(err.message); // Isse asli wajah pata chalegi
    });
}

app.get('/', (req, res) => {
    res.send(`<h1>Shahwez Elite Hub</h1><p>Status: ${client.user ? 'Online as ' + client.user.tag : 'Offline'}</p>`);
});

app.listen(port, () => console.log(`Server on ${port}`));
