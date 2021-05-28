const Discord = require('discord.js')
const qdb = require('quick.db');
const {
    muteunmutelogkanali
} = require("../config/config.json");

exports.run = async (client, message, args) => {


    /* Hatalar / yazımı */

    const yetersizYetki = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Yetkiniz bulunmamaktadır.**')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))

    const kisiyiBelirt = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Susturulması açılacak kişiyi belirtiniz.**')
    .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
        
    if (!message.member.hasPermission('MANAGE_MESSAGES')) return message.channel.send(yetersizYetki)
    const mod = message.author;
    let guild = message.guild
    let kullanici = message.mentions.members.first() || message.guild.members.cache.get(args[0])
    if (!kullanici) return message.channel.send(kisiyiBelirt)
    let muterole = message.guild.roles.cache.find(x => x.name === 'Muted - [system for byt]');
    if (!muterole) {
        try {
            muterole = await message.guild.roles.create({
                data: {
                    name: 'Muted - [system for byt]',
                    color: '#080000',
                    permission: []
                }
            });
            message.guild.channels.cache.forEach(async (channel, id) => {
                await channel.createOverwrite(muterole, {
                    SEND_MESSAGES: false,
                    ADD_REACTION: false,
                    CONNECT: false
                });
            });
        } catch (e) {
            console.log(e.message);
        }
    }


    message.channel.send(" :white_check_mark:  Kullanıcı susturulması başarıyla kaldırıldı.")
    await (kullanici.roles.remove(muterole.id));

    /* Log  */
    const logMesaji = new Discord.MessageEmbed()
        .setThumbnail(kullanici.user.avatarURL({
            dynamic: true
        }))
        .setAuthor(kullanici.user.tag, kullanici.user.avatarURL({
            dynamic: true
        }))
        .setTitle('Susturulma Kaldırma Raporu')
        .addField("\u200B", "\u200B")
        .setDescription(`** :man_police_officer: :loud_sound: ${mod}, ${kullanici} kişisinin susturulmasını kaldırdı. **`)
        .setColor("ORANGE")
        .setTimestamp()
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
    client.channels.cache.get(muteunmutelogkanali).send(logMesaji)


}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['unmute'],
    permLevel: 2
}

exports.help = {
    name: 'Unmute',
    description: 'Belirtilen kişinin susturulmasını kaldırır.',
}