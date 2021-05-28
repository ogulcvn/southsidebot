const Discord = require('discord.js');
const { bankickunbanlogkanali } = require("../config/config.json");




exports.run = async (client, message, args) => {

    const hataKisi = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Kicklenecek kişiyi belirtiniz.**')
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
    var kullanici = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
    
    if (!message.member.hasPermission("KICK_MEMBERS")) return message.channel.send(yetersizYetki)
    if (!kullanici) return message.channel.send(hataKisi);


    var reason = args.slice(1).join(' ');
    message.guild.member(kullanici.id).kick(reason);
    message.channel.send(" :white_check_mark:  Kullanıcı başarıyla kicklendi.")

    /* Log*/
    const logMesaji = new Discord.MessageEmbed()
        .setThumbnail(kullanici.user.avatarURL({
            dynamic: true
        }))
        .setAuthor(kullanici.user.tag, kullanici.user.avatarURL({
            dynamic: true
        }))
        .setTitle('Kick Raporu')
        .addField ("\u200B", "\u200B")
        .setDescription(`** :man_police_officer: :scales:   ${message.author} ; ${kullanici} kişisini '${reason}' sebebiyle kickledi.**`)
        .setColor("YELLOW")
        .setTimestamp()
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
    client.channels.cache.get(bankickunbanlogkanali).send(logMesaji)
}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['kick', 'at'],
    permLevel: 3
};
exports.help = {
    name: 'Kick',
    description: 'Kullanıcıyı kickler.',
}