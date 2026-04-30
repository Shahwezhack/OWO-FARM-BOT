const express = require('express');
const { Client } = require('discord.js-selfbot-v13');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Web Panel Interface
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Elite Farm Hub</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
                body { background: #0f172a; color: white; font-family: sans-serif; text-align: center; padding: 20px; }
                .card { background: #1e293b; padding: 20px; border-radius: 10px; display: inline-block; margin-top: 50px; border: 1px solid #38bdf8; }
                input { width: 80%; padding: 10px; margin: 10px 0; border-radius: 5px; border: none; }
                button { background: #38bdf8; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>OwO Elite Farm</h1>
                <form action="/start" method="POST">
                    <input type="text" name="token" placeholder="Discord Token" required><br>
                    <input type="text" name="channelId" placeholder="Channel ID" required><br>
                    <button type="submit">Start Farming</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// Farming Logic
app.post('/start', (req, res) => {
    const { token, channelId } = req.body;
    const client = new Client({ checkUpdate: false });

    client.on('ready', () => {
        console.log(`Bot Started: ${client.user.tag}`);
        
        // Anti-Detection Farming Loop
        setInterval(() => {
            const channel = client.channels.cache.get(channelId);
            if (channel) {
                channel.send('owo h');
                
                // Random delay between 'h' and 'w'
                setTimeout(() => {
                    channel.send('owo w');
                }, Math.floor(Math.random() * 5000) + 10000); // 10-15 seconds delay
            }
        }, Math.floor(Math.random() * 5000) + 20000); // 20-25 seconds loop
    });

    client.login(token).catch(err => console.error("Login Failed for a user."));
    res.send("<h1>Farming Signal Sent!</h1><p>Check your Discord channel in a few seconds.</p><a href='/' style='color:#38bdf8'>Go Back</a>");
});

app.listen(port, () => console.log(`Server running on port ${port}`));
