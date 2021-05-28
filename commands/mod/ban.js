const Discord = require('discord.js');
const { bankickunbanlogkanali  } = require("../config/config.json");



exports.run = async (client, message, args) => {

    const hataKisi = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Banlanacak kişiyi belirtiniz.**')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
        

    const yetersizYetki = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Yetkiniz bulunmamaktadır.**')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))

    let guild = message.guild
    let reason = args.slice(1).join(' ');
    let kullanici = message.mentions.users.first() || client.users.cache.get(args[0])

    if (!message.member.hasPermission("BAN_MEMBERS")) return message.channel.send(yetersizYetki);
    if (!kullanici) return message.channel.send(hataKisi);

    if (reason.length < 0) return message.channel.send("");
    guild.members.ban(kullanici.id, {
        reason: reason
    });
    message.channel.send(" :white_check_mark:  Kullanıcı başarıyla banlandı.")
 

    /* Log*/
    const logMesaji = new Discord.MessageEmbed()
        .setThumbnail(kullanici.avatarURL({
            dynamic: true
        }))
        .setAuthor(kullanici.tag, kullanici.avatarURL({
            dynamic: true
        }))
        .setTitle('Ban Raporu')
        .addField ("\u200B", "\u200B")
        .setDescription(`** :man_police_officer: :hammer:   ${message.author} ; ${kullanici}  kişisini, '${reason}' sebebiyle banladı.**`)
        .setColor("RED")
        .setTimestamp()
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
    client.channels.cache.get(bankickunbanlogkanali).send(logMesaji)
}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['ban', 'yasakla'],
    permLevel: 3
};
exports.help = {
    name: 'Ban',
    description: 'Kullanıcıyı banlar.',
}