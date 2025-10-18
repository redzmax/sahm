require('dotenv').config();
const keepAlive = require('./keep_alive');
const { Client, GatewayIntentBits, Collection, REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { storesDB } = require('./utils/database');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ]
});

client.commands = new Collection();
const commands = [];

// تحميل الأوامر
const commandFolders = fs.readdirSync(path.join(__dirname, 'commands'));
for (const folder of commandFolders) {
  const commandFiles = fs.readdirSync(path.join(__dirname, 'commands', folder)).filter(file => file.endsWith('.js'));
  for (const file of commandFiles) {
    const command = require(path.join(__dirname, 'commands', folder, file));
    client.commands.set(command.data.name, command);
    commands.push(command.data.toJSON());
  }
}

// تسجيل الأوامر
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

client.once('ready', async () => {
  console.log(`✅ البوت جاهز! تم تسجيل الدخول كـ ${client.user.tag}`);
  
  // الأوامر تم تسجيلها مسبقاً عبر register-commands.js
  console.log(`📋 ${commands.length} أمر جاهز للاستخدام!`);
  
  // تحديث حالة البوت لعرض عدد السيرفرات
  const updateStatus = () => {
    const serverCount = client.guilds.cache.size;
    client.user.setPresence({
      activities: [{
        name: `${serverCount} سيرفر | /help`,
        type: 3 // Watching
      }],
      status: 'online'
    });
  };
  
  updateStatus();
  // تحديث كل 10 دقائق
  setInterval(updateStatus, 10 * 60 * 1000);
  
  console.log(`🌐 البوت موجود في ${client.guilds.cache.size} سيرفر`);
  console.log(`🔗 رابط السيرفر: https://discord.gg/53gjuYT4zm`);
  
  // فحص المتاجر المنتهية كل ساعة
  setInterval(() => {
    const now = Date.now();
    const deleted = storesDB.prepare('DELETE FROM stores WHERE expires_at <= ?').run(now);
    if (deleted.changes > 0) {
      console.log(`🗑️ تم حذف ${deleted.changes} متجر منتهي`);
    }
  }, 60 * 60 * 1000);
});

// معالجة الرسائل
client.on('messageCreate', async message => {
  // تجاهل رسائل البوتات
  if (message.author.bot) return;
  
  // الرد على كلمة "كلاود"
  if (message.content.toLowerCase().includes('كلاود')) {
    try {
      await message.reply('تعال');
    } catch (error) {
      console.error('خطأ في الرد على كلاود:', error);
    }
  }
  
  // أمر !say
  if (message.content.startsWith('!say ')) {
    // التحقق من صلاحيات الإدارة
    if (!message.member.permissions.has('Administrator')) {
      return message.reply('❌ هذا الأمر للإدارة فقط!');
    }
    
    const text = message.content.slice(5).trim();
    if (!text) {
      return message.reply('❌ يرجى كتابة رسالة بعد الأمر!');
    }
    
    try {
      await message.delete();
      await message.channel.send(text);
    } catch (error) {
      console.error('خطأ في أمر !say:', error);
      message.reply('❌ حدث خطأ أثناء إرسال الرسالة!');
    }
  }
});

// معالجة الأوامر
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error('❌ خطأ في تنفيذ الأمر:', error);
    
    const errorMessage = {
      content: '❌ حدث خطأ أثناء تنفيذ هذا الأمر!',
      ephemeral: true
    };
    
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(errorMessage);
    } else {
      await interaction.reply(errorMessage);
    }
  }
});

// تشغيل خادم Keep-Alive
keepAlive();

// تسجيل الدخول
client.login(process.env.DISCORD_TOKEN);

