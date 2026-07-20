const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

const TOKEN = "MTUyODI0NTQ4Mzg3OTc5MjY3MA.G5iRBX.znKdCm07Z1yHQQ-tmzDIZO60u0oSP7Y3yxS4Sc";

client.once("ready", () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "loja") {
    const loja = new EmbedBuilder()
      .setTitle("🛒 Loja")
      .setDescription(
        "📦 **Produto 1**\nR$10,00\n\n📦 **Produto 2**\nR$20,00"
      )
      .setColor("
