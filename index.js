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
  '!guerrero-proteccion': {
    'Opcion 1': 'https://www.zockify.com/forever/bis/?class=warrior&spec=protection&faction=alliance&phase=pre-raid'
  },

  'guerrero-furia': {
    'Classic Opcion 1':'https://www.wowisclassic.com/en/best-in-slot/warrior/?phase=1&specialization=fury'
  },
  'guerrero-armas': {
    TBC: 'https://wowtbc.gg/bis-list/arms-warrior/',
    LK: 'https://wowtbc.gg/wotlk/bis-list/arms-warrior/'
  },
  // BRUJO
  'brujo-afliccion': {
    Classic: 'https://wowtbc.gg/classic/bis-list/affliction-warlock/'
  },
  'brujo-demonologia': {
    TBC: 'https://wowtbc.gg/bis-list/demonology-warlock/',
    LK: 'https://wowtbc.gg/wotlk/bis-list/demonology-warlock/'
  },
  'brujo-destruccion': {
    Classic: 'https://wowtbc.gg/classic/bis-list/destruction-warlock/'
  },
 // CHAMÁN
  'chaman-elemental': {
    'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/shaman/?phase=1&specialization=elem'
  },
  'chaman-restauracion': {
    'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/shaman/?phase=1&specialization=resto'
  },
  'chaman-mejora': {
    'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/shaman/?phase=1&specialization=enhan'
  },
    // SACERDOTE
  'sacerdote-sagrado': {
    'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/priest/?phase=1&specialization=holy',
  },
  'sacerdote-sombras': {
    'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/priest/?phase=1&specialization=shadow'
  },
  'sacerdote-disciplina': {
  LK: 'https://wowtbc.gg/wotlk/bis-list/discipline-priest/'
  },
  // PALADÍN
  'paladin-protecion': {
    Classic: 'https://www.wowisclassic.com/en/best-in-slot/paladin/?phase=1&specialization=protection',
  },
   'paladin-retribucion': {
    'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/paladin/?phase=1&specialization=ret'
   },
   'paladin-sagrado': {
   'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/paladin/?phase=1&specialization=heal'
  },
  // PÍCARO
  'picaro-dagas': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/rogue/?phase=1&specialization=dagger',
  }, 
  'picaro-espadas': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/rogue/?phase=1&specialization=sword',
  'Classic Opcion 2': 'https://wowtbc.gg/classic/bis-list/combat-rogue/',
  },
  'picaro-combate': {
  TBC: 'https://wowtbc.gg/bis-list/combat-rogue/',
  LK: 'https://wowtbc.gg/wotlk/bis-list/combat-rogue/'
  },
  'pica-asesinato': {
  TBC: 'https://wowtbc.gg/bis-list/assassination-rogue/',
  LK: 'https://wowtbc.gg/wotlk/bis-list/assassination-rogue/'
  },
  'picaro-sutileza': {
   TBC: 'https://wowtbc.gg/bis-list/subtlety-rogue/',
  },
  // MAGO
  'mago-arcano': {
  Classic: 'https://wowtbc.gg/classic/bis-list/arcane-mage/'
  },
  'mago-escarcha': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/mage/?phase=1'
  },
  'mago-fuego': {
  Classic: 'https://wowtbc.gg/classic/bis-list/fire-mage/'
  },
  // DRUIDA
  'druida-oso': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/druid/?phase=1&specialization=tank'
  },
  'druida-gato': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/druid/?phase=1&specialization=cat'
  },
  'druida-equilibrio': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/druid/?phase=1&specialization=balance'
  },
  'druida-restauracion': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/druid/?phase=1&specialization=resto'
  },
  //CAZADOR
  'cazador-punteria': {
  'Classic Opcion 1': 'https://www.wowisclassic.com/en/best-in-slot/hunter/?phase=1&specialization=hunter',
  'Classic Opcion 2': 'https://wowtbc.gg/classic/bis-list/marksmanship-hunter/'
  },
  'cazador-bestias': {
  TBC: 'https://wowtbc.gg/bis-list/beast-mastery-hunter/',
  LK: 'https://wowtbc.gg/wotlk/bis-list/beast-mastery-hunter/',
  },
  'cazador-supervivencia': {
  TBC: 'https://wowtbc.gg/bis-list/survival-hunter/',
  LK: 'https://wowtbc.gg/wotlk/bis-list/survival-hunter/',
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

  const comando = msg.replace('!', '');

  if (!guias[comando]) return;

 const guia = guias[comando];
let respuesta = '';

if (guia.Classic) {
  respuesta += `**World of Warcraft Classic:**\n<${guia.Classic}>\n\n`;
}

if (guia['Classic Opcion 1']) {
  respuesta += `**World of Warcraft Classic - Opción 1:**\n<${guia['Classic Opcion 1']}>\n\n`;
}

if (guia['Classic Opcion 2']) {
  respuesta += `**World of Warcraft Classic - Opción 2:**\n<${guia['Classic Opcion 2']}>\n\n`;
}

if (guia.TBC) {
  respuesta += `**World of Warcraft: The Burning Crusade:**\n<${guia.TBC}>\n\n`;
}

if (guia.LK) {
  respuesta += `**World of Warcraft: Wrath of the Lich King:**\n<${guia.LK}>\n\n`;
}

  respuesta += '**Ten en cuenta que el enlace es solo una referencia del equipo (Pre-BiS/BiS); ajústalo según la fase y tu progreso.**';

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
