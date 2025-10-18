require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandFolders = fs.readdirSync(path.join(__dirname, 'commands'));

for (const folder of commandFolders) {
  const commandFiles = fs.readdirSync(path.join(__dirname, 'commands', folder)).filter(file => file.endsWith('.js'));
  for (const file of commandFiles) {
    delete require.cache[require.resolve(path.join(__dirname, 'commands', folder, file))];
    const command = require(path.join(__dirname, 'commands', folder, file));
    commands.push(command.data.toJSON());
  }
}

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log(`🔄 تسجيل ${commands.length} أمر مباشرة...`);
    
    const data = await rest.put(
      Routes.applicationCommands('1224593395725369394'),
      { body: commands }
    );
    
    console.log(`✅ تم تسجيل ${data.length} أمر بنجاح!`);
  } catch (error) {
    console.error('❌ خطأ:', error.message);
  }
})();
