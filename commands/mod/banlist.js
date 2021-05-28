const Discord = require('discord.js');



exports.run = async (client, message, args) => {

        var userlist = message.guild.fetchBans();
        userlist.then(collection => {
          if (collection.first() == null) {
            const embed = new Discord.MessageEmbed()
              .setTitle(`Banlanan kullanıcı bulunamadı`)
              .setColor("RED");
            message.channel.send({
              embed
            });
          } else {
            const embed = new Discord.MessageEmbed()
              .setTitle(":no_entry_sign: İsim  |  ID ")
              .setColor("RED");
            for (userlist of collection) {
              var user = userlist[1];
              embed.addField(` **${user.tag}**  ${user.id}`, `_________ _____________`);
            }
            message.channel.send({
              embed
            });
          }
        });

}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['banlist', 'banlananlar'],
    permLevel: 3
};
exports.help = {
    name: 'Banlist',
    description: 'Ban listi görüntüler.',
}