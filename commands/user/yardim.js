const Discord = require('discord.js');
const {  prefix  } = require("../config/config.json");


exports.run = async (client, message, args) => {


   

const embed = new Discord.MessageEmbed()
.setDescription(`**Komutlar**`)
.addField("Tasarım Yaptır", `${prefix}tasarım : Tasarım isteğinizi yetkililere gönderir.`)
//.addField("Moderasyon Komutları", `${prefix}ban : Belirttiğiniz kişiyi sunucudan banlar. \n ${prefix}unban : Belirttiğiniz banlı kişinin banını kaldırır \n ${prefix}banlist : Sunucudaki banlı kişileri listeler \n ${prefix}kick : Belirttiğiniz kişiyi sunucudan kickler. \n ${prefix}mute : Belirttiğiniz kişiyi sunucuda susturur. \n ${prefix}unmute : Belirttiğiniz kişi susturulmuşsa, susturulmasını kaldırır.`)
//.addField("Kullanıcı Komutları", `${prefix}avatar : Belirttiğiniz kişinin avatarını gösterir.`)
//.addField("Özel Komutlar", `${prefix}satış : Özel Komut. \n ${prefix}satışbilgi : Özel Komut.`)
.setColor('#00FF72')
.setFooter(message.author.tag, message.author.avatarURL({
    dynamic: true
}))

message.channel.send(embed);




}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['yardım', 'help'],
    permLevel: 0
};
exports.help = {
    name: 'Yardım',
    description: 'Komutları gösterir.',
}