const Discord = require('discord.js');
const { bankickunbanlogkanali } = require("../config/config.json");



exports.run = async (client, message, args) => {

    const hataKisi = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **ID hatalı veya kullanıcı ban listesinde yer almıyor.**')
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

    if (!message.member.hasPermission("BAN_MEMBERS")) return message.channel.send(yetersizYetki)
    let user = args[0];
    const banList = await message.guild.fetchBans();
    if (!user || isNaN(user) || !banList.has(user)) {
        return message.channel.send(hataKisi)
    }
    message.guild.members.unban(user);
    message.channel.send(" :white_check_mark:  Kullanıcı yasağı başarıyla kalktı.")

    /* Log*/
    const logMesaji = new Discord.MessageEmbed()
        .setTitle('Unban Raporu')
        .addField ("\u200B", "\u200B")
        .setDescription(`** :man_police_officer: :unlock:      ${message.author} ;   <@${user}> kişisinin yasağını kaldırdı.**`)
        .setColor("GREEN")
        .setTimestamp()
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
    client.channels.cache.get(bankickunbanlogkanali).send(logMesaji)
}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['unban', 'bankaldir'],
    permLevel: 3
};
exports.help = {
    name: 'Unban',
    description: 'Kullanıcının banını kaldırır.',
}