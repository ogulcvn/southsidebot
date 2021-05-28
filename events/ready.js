const Discord = require('discord.js');
const moment = require('moment');
const chalk = require('chalk');
const { prefix } = require('../commands/config/config.json')

module.exports = client => {

/* Bot durum */
  client.user.setActivity("SouthSide | -tasarım ", { /* oynuyor yazısı */
    type: "STREAMING", /* bot durum modu */
    url: "https://www.twitch.tv/zhyrox2" /* yayıncı modundaki url */
  });


  /* Cmd Durumları */
  console.log(`${client.user.username} başarıyla aktif oldu!`); /* Bot Aktif olma*/
}



// WATCHING IZLIYOR
// LISTENING DINLIYOR
// PLAYING OYNUYOR

// dnd = rahatsız etmeyin
// online = çevrimiçi
// idle = boşta
// streaming = yayında

