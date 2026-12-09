const { Client, GatewayIntentBits } = require('discord.js');
const express = require("express");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});
client.once('ready', () => {
  console.log(`Bot conectado como ${client.user.tag}`);
});

// 🔹 DATOS (FUERA)
const guias = {
  // GUERRERO
'!guerrero': {
  'Protección': 'https://www.zockify.com/forever/bis/?class=warrior&spec=protection&faction=alliance&phase=pre-raid',
  'Furia': 'https://www.zockify.com/forever/bis/?class=warrior&spec=fury&faction=alliance&phase=pre-raid',
  'Armas': 'https://www.zockify.com/forever/bis/?class=warrior&spec=arms&faction=alliance&phase=pre-raid'
},
  // BRUJO
  '!brujo': {
  'Afliccion': 'https://www.zockify.com/forever/bis/?class=warlock&spec=affliction&faction=alliance&phase=pre-raid',
  'Demonologia': 'https://www.zockify.com/forever/bis/?class=warlock&spec=demonology&faction=alliance&phase=pre-raid',
  'Destruccion': 'https://www.zockify.com/forever/bis/?class=warlock&spec=destruction&faction=alliance&phase=pre-raid'
  },
 // CHAMÁN
  '!chaman': {
  'Elemental': 'https://www.zockify.com/forever/bis/?class=shaman&spec=elemental&faction=alliance&phase=pre-raid',
  'Restauracion': 'https://www.zockify.com/forever/bis/?class=shaman&spec=restoration&faction=alliance&phase=pre-raid',
  'Mejora': 'https://www.zockify.com/forever/bis/?class=shaman&spec=enhancement&faction=alliance&phase=pre-raid'
  },
    // SACERDOTE
  '!sacerdote': {
  'Disciplina': 'https://www.zockify.com/forever/bis/?class=priest&spec=discipline&faction=alliance&phase=pre-raid',
  'Sagrado': 'https://www.zockify.com/forever/bis/?class=priest&spec=holy&faction=alliance&phase=pre-raid',
  'Sombras': 'https://www.zockify.com/forever/bis/?class=priest&spec=shadow&faction=alliance&phase=pre-raid'
  },
  // PALADÍN
  '!paladin': {
   'Proteción': 'https://www.zockify.com/forever/bis/?class=paladin&spec=protection&faction=alliance&phase=pre-raid',
   'Retribución': 'https://www.zockify.com/forever/bis/?class=paladin&spec=retribution&faction=alliance&phase=pre-raid',
   'Sagrado': 'https://www.zockify.com/forever/bis/?class=paladin&spec=holy&faction=alliance&phase=pre-raid',
   'Shockadin': 'https://www.zockify.com/forever/bis/?class=paladin&spec=shockadin&faction=alliance&phase=pre-raid'
  },
  // PÍCARO
  '!picaro': {
  'Asesinato': 'https://www.zockify.com/forever/bis/?class=rogue&spec=assassination&faction=alliance&phase=pre-raid',
  'Combate': 'https://www.zockify.com/forever/bis/?class=rogue&spec=combat&faction=alliance&phase=pre-raid',
  'Sutileza': 'https://www.zockify.com/forever/bis/?class=rogue&spec=subtlety&faction=alliance&phase=pre-raid'
  },
  // MAGO
  '!mago': {
  'Arcano': 'https://www.zockify.com/forever/bis/?class=mage&spec=arcane&faction=alliance&phase=pre-raid',
  'Escarcha': 'https://www.zockify.com/forever/bis/?class=mage&spec=frost&faction=alliance&phase=pre-raid',
  'Fuego': 'https://www.zockify.com/forever/bis/?class=mage&spec=fire&faction=alliance&phase=pre-raid',
  'Fuego gélido': 'https://www.zockify.com/forever/bis/?class=mage&spec=frostfire&faction=alliance&phase=pre-raid'
  }, 
  // DRUIDA
  '!druida': {
  'Guardián': 'https://www.zockify.com/forever/bis/?class=druid&spec=guardian&faction=alliance&phase=pre-raid',
  'Feral': 'https://www.zockify.com/forever/bis/?class=druid&spec=feral&faction=alliance&phase=pre-raid',
  'Equilibrio': 'https://www.zockify.com/forever/bis/?class=druid&spec=balance&faction=alliance&phase=pre-raid',
  'Restauración': 'https://www.zockify.com/forever/bis/?class=druid&spec=restoration&faction=alliance&phase=pre-raid'
  },
  //CAZADOR
  '!cazador': {
  'Puntería': 'https://www.zockify.com/forever/bis/?class=hunter&spec=marksmanship&faction=alliance&phase=pre-raid',
  'Bestias': 'https://www.zockify.com/forever/bis/?class=hunter&spec=beast-mastery&faction=alliance&phase=pre-raid',
  'Supervivencia': 'https://www.zockify.com/forever/bis/?class=hunter&spec=survival&faction=alliance&phase=pre-raid',
  'Mele': 'https://www.zockify.com/forever/bis/?class=hunter&spec=melee&faction=alliance&phase=pre-raid'
  };  
// 🔹 UN SOLO EVENTO
client.on('messageCreate', message => {
  if (message.author.bot) return;

  const msg = message.content.toLowerCase();

  // COMANDO DC
  if (msg === '!dc') {
    return message.reply('Únete a nuestro Discord:\nhttps://discord.gg/hDzSYR9erM');
  }

  // COMANDO WSP
  if (msg === '!wsp') {
    return message.reply('Grupo de WhatsApp:\nhttps://chat.whatsapp.com/FCFLJO3FkHZGkrtYPNCTfG?s=cl&p=a&iam=2');
  }

// DETECTAR COMANDOS
if (!msg.startsWith('!')) return;

const comando = msg.slice(1).trim();

if (!guias[comando]) return;

const guia = guias[comando];
let respuesta = '';

if (guia.Forever) {
  respuesta += `**World of Warcraft Forever:**\n<${guia.Classic}>\n\n`;
}

if (guia['Classic Opcion 1']) {
  respuesta += `**World of Warcraft Classic - Opción 1:**\n<${guia['Classic Opcion 1']}>\n\n`;
}

if (guia['Classic Opcion 2']) {
  respuesta += `**World of Warcraft Classic - Opción 2:**\n<${guia['Classic Opcion 2']}>\n\n`;
}

  respuesta += '**Ten en cuenta que el enlace es solo una referencia del equipo (Pre-BiS); ajústalo según la fase y tu progreso.**';

  message.reply(respuesta);
});

// LOGIN
client.login(process.env.TOKEN);

// EXPRESS
const app = express();

app.get("/", (req, res) => {
  res.send("Bot activo ✅");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
