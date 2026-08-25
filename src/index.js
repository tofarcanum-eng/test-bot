const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

console.log("🧪 MINIMAL BOT TEST");
console.log("TOKEN exists:", !!process.env.TOKEN);

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

// Track if ready event fired
let readyFired = false;

client.once("ready", (client) => {
    readyFired = true;
    console.log("✅ SUCCESS! Bot is online as:", client.user.tag);
    process.exit(0);
});

client.on("error", (error) => {
    console.error("❌ CONNECTION ERROR:", error.message);
    process.exit(1);
});

console.log("📡 Logging in...");
client.login(process.env.TOKEN);

// Timeout after 15 seconds
setTimeout(() => {
    if (!readyFired) {
        console.error("❌ TIMEOUT: Bot did not connect in 15 seconds");
        console.error("❌ This means Render cannot reach Discord API");
        process.exit(1);
    }
}, 15000);