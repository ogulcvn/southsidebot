const Discord = require('discord.js');
const { tasarımyaptırlogkanal } = require("../config/config.json");




exports.run = async (client, message, args) => {

    let guild = message.guild

    /* Log*/
    const logMesajitasarım = new Discord.MessageEmbed()
        .setThumbnail(message.author.displayAvatarURL({
            dynamic: true
        }))
        .setAuthor(message.author.tag, message.author.displayAvatarURL({
            dynamic: true
        }))
        .setTitle('Tasarım İsteği          ')
        .addField('Tasarım İsteyen Kişi',` ${message.author}`)
        .addField('Tasarım İsteyen Kişi ID',` ${message.author.id}`)
        .setColor("GREEN")
        .setTimestamp()
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
    client.channels.cache.get(tasarımyaptırlogkanal).send(logMesajitasarım)
    message.delete({ timeout: 1000 }) 
   message.channel.send(" :white_check_mark:  Tasarım isteğiniz başarıyla gönderimiştir. En kısa zamanda yetkililer size ulaşacaktır.")
   
}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['tasarımyaptır', 'tasarım'],
    permLevel: 0
};
exports.help = {
    name: 'Tasarım',
    description: 'Tasarım yaptırmak isteyenin ticket atabileceği yöntem.',
}