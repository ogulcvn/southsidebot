const Discord = require('discord.js');




exports.run = async (client, message, args) => {

    const hataKisi = new Discord.MessageEmbed()
        .setColor('RED')
        .setTitle('Hata')
        .setDescription(' **Avatarı gösterilecek kişiyi belirtiniz.**')
    if (!message.mentions.users.size)
     { 
        message.channel.send(hataKisi);
        return;
     }

    var kullanici = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
    const avatarEmbed = new Discord.MessageEmbed()
        .setDescription(`**${kullanici} Kişisinin avatarı.**`)
        .setColor('RANDOM')
        .setImage(kullanici.user.displayAvatarURL({
            dynamic: true
        }))
        .setFooter(message.author.tag, message.author.avatarURL({
            dynamic: true
        }))
    message.channel.send(avatarEmbed);
    message.author.then(message.delete({timeout: 1000}));


}

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['avatar', 'pp'],
    permLevel: 0
};
exports.help = {
    name: 'Avatar',
    description: 'Avatarı gösterir.',
}