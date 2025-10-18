require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandFolders = fs.readdirSync(path.join(__dirname, 'commands'));

for (const folder of commandFolders) {
  const commandFiles = fs.readdirSync(path.join(__dirname, 'commands', folder)).filter(file => file.endsWith('.js'));
  for (const file of commandFiles) {
    const command = require(path.join(__dirname, 'commands', folder, file));
    commands.push(command.data.toJSON());
  }
}

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log(`🔄 بدء تسجيل ${commands.length} أمر...`);
    
    // جلب الأوامر الحالية
    const currentCommands = await rest.get(
      Routes.applicationCommands('1224593395725369394')
    );
    
    console.log(`📋 عدد الأوامر الحالية: ${currentCommands.length}`);
    
    // حذف الأوامر القديمة واحد واحد (ما عدا Entry Point)
    for (const cmd of currentCommands) {
      try {
        await rest.delete(
          Routes.applicationCommand('1224593395725369394', cmd.id)
        );
        console.log(`🗑️ تم حذف: ${cmd.name}`);
      } catch (err) {
        console.log(`⚠️ تخطي: ${cmd.name} (Entry Point)`);
      }
    }
    
    // إضافة الأوامر الجديدة
    const data = await rest.put(
      Routes.applicationCommands('1224593395725369394'),
      { body: commands }
    );
    
    console.log(`✅ تم تسجيل ${data.length} أمر بنجاح!`);
  } catch (error) {
    console.error('❌ خطأ:', error);
  }
})();

