const Discord = require('discord.js');
const {
    prefix,
    satisbilgikanali
} = require("../config/config.json");



exports.run = async (client, message, args) => {

    const yetersizYetki = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Yetkiniz bulunmamaktadır.**')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))   
    
    if (!message.member.hasPermission("ADMINISTRATOR")) return message.channel.send(yetersizYetki);

    var kategori1 = args[0]
    var kategori2 = args[1]
    var aliciID = args[2];
    var ücret = args[3];
    var bağlantı = args[4];
    var tasarımfotosu = args[5];

    const tasarımEmbed = new Discord.MessageEmbed()
        .setAuthor('South Side Satış Bilgileri')
        .setTitle(` ${kategori1} ${kategori2} Tasarımı`)
        .setThumbnail("https://i.hizliresim.com/nsw00hy.jpg")
        .addField('Satış Yapılan Kişi', `<@${aliciID}>`)
        .addField('Satılan Tasarım', `${kategori1} ${kategori2}`)
        .addField('Alınan Ücret', `${ücret} TL`)
        .addField('Bağlantı Linki', `${bağlantı}`)
        .setImage(`${tasarımfotosu}`)
        .setColor('GREEN')
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
        .setTimestamp();
    client.channels.cache.get(satisbilgikanali).send(tasarımEmbed);
    message.delete({ timeout: 1000 }) 

}

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['satış', 'satis'],
    permLevel: 4
};
exports.help = {
    name: 'Satış',
    description: 'Satış komutu.',
}