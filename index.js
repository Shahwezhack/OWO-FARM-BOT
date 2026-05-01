const express = require('express');
const { Client } = require('discord.js-selfbot-v13');
const app = express();
const port = process.env.PORT || 7860;

const client = new Client({ checkUpdate: false });

// Bot Login Logic (Hamesha on rehne ke liye)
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
            }, Math.floor(Math.random() * 5000) + 10000); // 10-15s delay
        }
    }, Math.floor(Math.random() * 5000) + 20000); // 20-25s loop
});

if (token) {
    client.login(token).catch(err => console.error("❌ Login Failed"));
}

// Web Interface (Sirf status dekhne ke liye)
app.get('/', (req, res) => {
    res.send(`<h1>Shahwez Elite Hub is Running</h1><p>Status: ${client.user ? 'Online as ' + client.user.tag : 'Offline'}</p>`);
});

app.listen(port, () => console.log(`Server running on port ${port}`));
