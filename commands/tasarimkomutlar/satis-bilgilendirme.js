const Discord = require('discord.js');
const {
    prefix,
    satisbilgikanali
} = require("../config/config.json");



exports.run = async (client, message, args) => {

    if (!message.member.hasPermission("ADMINISTRATOR"));

    const bilgilendirme = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Satış Bilgilendirme')
        .addField("Örnek", `${prefix}satış (Kategori İsmi) (Müşteri Discord ID) (Alınan Ücret) (Ulaşım/Bağlantı Adresi) (Resim URL)`)
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))   

        const bilgilendirme2 = new Discord.MessageEmbed()
        .setColor('YELLOW')
        .setTitle('Önemli Not')
        .setDescription("**Kategori İsmi = 2 Kelime** olmak zorundadır.\n **ResimURL = HTTPS://** ile başlamak zorundadır...")
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))   
                
    message.channel.send(bilgilendirme);
    message.channel.send(bilgilendirme2);

}

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['satışbilgi', 'satışbilgilendirme','bilgi'],
    permLevel: 4
};
exports.help = {
    name: 'Satış Şablon',
    description: 'Satış örnek şablon komutu.',
}
