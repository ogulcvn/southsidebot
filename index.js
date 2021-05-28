const Discord = require('discord.js');
const client = new Discord.Client();
const config = require("./commands/config/config.json");
const AsciiTable = require('ascii-table');
const fs = require("fs");
require('./util/eventHandler.js')(client);
const qdb = require('quick.db');


var commandtable = new AsciiTable('byt for system');
client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
commandtable.setHeading("Komut", 'Durum', "Kullanim")
fs.readdirSync('./commands').forEach(dir => {
const commandFiles = fs.readdirSync(`./commands/${dir}/`).filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
  const komutcuklar = require(`./commands/${dir}/${file}`);
  if (komutcuklar.help.name) {
  client.commands.set(komutcuklar.help.name, komutcuklar);
  commandtable.addRow(komutcuklar.help.name, "Aktif", komutcuklar.conf.aliases)
} else {
  commandtable.addRow(komutcuklar.help.name, "Hatali")
  continue;
    }
    komutcuklar.conf.aliases.forEach(alias => {
      client.aliases.set(alias, komutcuklar.help.name);
    });
  }
})
console.log(commandtable.toString())

client.elevation = message => {
  if(!message.guild) {
	return; }
  let permlvl = 0;
  if (message.member.hasPermission("MANAGE_MESSAGES")) permlvl = 1;
  if (message.member.hasPermission("MUTE_MEMBERS")) permlvl = 2;
  if (message.member.hasPermission("BAN_MEMBERS")) permlvl =3;
  if (message.member.hasPermission("ADMINISTRATOR")) permlvl = 4;
  if (message.author.id === 'bytbaba') permlvl = 5;
  return permlvl;
};


client.on('guildMemberAdd', member =>  {
  const girisKanali = member.guild.channels.cache.get(config.gelengidenkanali);
  girisKanali.send(`**  :inbox_tray:  ${member} adlı kişi sunucuya giriş yaptı. Sunucumuzda anlık olarak ${member.guild.memberCount} kişi bulunmaktadır. **`);

  member.roles.add(config.otorolid);
  const otorolLogKanali = member.guild.channels.cache.get(config.otorollogkanali);
  otorolLogKanali.send(`**  :white_check_mark:  ${member} adlı kişiye <@&${config.otorolid}> rolü verildi.**`);

}) 

client.on('guildMemberRemove', member =>  {
  const cikisKanali = member.guild.channels.cache.get(config.gelengidenkanali);
  cikisKanali.send(`**  :outbox_tray:  ${member} adlı kişi sunucudan çıkış yaptı. Sunucumuzda anlık olarak ${member.guild.memberCount} kişi bulunmaktadır. **`);
}) 




/*client.on("message", msg => {
  var dm = client.channels.cache.get(config.botdmlogkanalid)
  if (msg.channel.type === "dm") {
      if (msg.author.id === client.user.id) return;
      const dmlogembed = new Discord.MessageEmbed()
          .setTitle(`${client.user.username} Dm Log`)
          .setTimestamp()
          .setColor("GREEN")
          .setThumbnail(msg.avatarURL({
            dynamic: true
        }))
          .addField("👥 │ Gönderen", msg.author.tag)
          .addField("🆔 │ Gönderen ID", msg.author.id)
          .addField("💬 │ Gönderilen Mesaj", msg.content)
      dm.send(dmlogembed)
  }
  if (msg.channel.bot) return;
});*/


client.login(config.token);