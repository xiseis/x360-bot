const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

const TOKEN = process.env.TOKEN;

client.once("ready", () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "loja") {
    const loja = new EmbedBuilder()
      .setTitle("🛒 Loja x360")
      .setDescription(
        "📦 **Produto 1**\n💰 R$10,00\n\n📦 **Produto 2**\n💰 R$20,00"
      )
      .setColor("Blue");

    await interaction.reply({ embeds: [loja] });
  }

  if (interaction.commandName === "comprar") {
    await interaction.reply(
      "✅ Pedido recebido! Aguarde um vendedor entrar em contato."
    );
  }
});

client.login(TOKEN);
