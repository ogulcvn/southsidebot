const Discord = require('discord.js')
const qdb = require('quick.db');
const {
    muteunmutelogkanali
} = require("../config/config.json");

exports.run = async (client, message, args) => {


    /* Hatalar / yazımı */
    const hataYetki = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Yetkiniz bulunmamaktadır.**')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))   
        
        const hataTemizleSayi = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Kaç mesaj silineceğini belirtiniz. (Max=100)**')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))

    if (!message.member.hasPermission('MANAGE_MESSAGES')) return message.channel.send(hataYetki)

    const sayi = args.slice(0).join('');
    if (sayi.length < 1) {
        return message.channel.send(hataTemizleSayi)
      } else {
        message.channel.bulkDelete(sayi);
      }

     
}

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['temizle', 'sil','clear'],
    permLevel: 1
}

exports.help = {
    name: 'Temizle',
    description: 'Belirtilen sayı kadar mesaj siler.',
}
