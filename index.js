import 'dotenv/config'
import linebot from 'linebot'
import axios from 'axios'
import * as cheerio from 'cheerio'
import { consola } from 'consola'

const bot = linebot({
  channelId: process.env.CHANNEL_ID,
  channelSecret: process.env.CHANNEL_SECRET,
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
})

bot.on('message', async (event) => {
  if (event.message.type === 'text') {
    // event.reply(event.message.text)
    try {
      const { data } = await axios.get(
        'https://tw.portal-pokemon.com/play/pokedex/' + event.message.text,
        {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36',
          },
        },
      )
      const $ = cheerio.load(data)
      const image = 'https://tw.portal-pokemon.com' + $('.pokemon-img__front').attr('src')
      await event.reply({
        type: 'image',
        originalContentUrl: image,
        previewImageUrl: image,
      })
    } catch (error) {
      console.log(error)
      event.reply('發生錯誤')
    }
  } else {
    event.reply('只接受文字')
  }
})

bot.listen('/', 3000, () => {
  consola.log('機器人啟動')
})
