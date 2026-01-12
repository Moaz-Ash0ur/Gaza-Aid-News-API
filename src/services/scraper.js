const axios = require("axios");
const cheerio = require("cheerio");
const News = require("../models/News");

const BASE_URL = "https://www.motqdmon.com/search/label/المساعدات";

async function scrapeNews() {
  for (let page = 1; page <= 10; page++) {
    const url =
      page === 1
        ? BASE_URL
        : `${BASE_URL}?max-results=10&start=${(page - 1) * 10}`;

    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const posts = $(".post").toArray();
    console.log(`Found ${posts.length} posts on page ${page}`);

    for (const el of posts) {
      const title = $(el).find(".post-title.entry-title a").text().trim();
      const dateText = $(el).find(".published").attr("title");

      if (!title || !dateText) continue;

      const parsedDate = new Date(dateText);
      if (isNaN(parsedDate.getTime())) {
        console.log(`Invalid date, skipping: ${title} - ${dateText}`);
        continue;
      }

      console.log(`Saving: ${title} - ${parsedDate}`);

      await News.updateOne(
        { title },
        { $setOnInsert: { title, publishedAt: parsedDate } },
        { upsert: true }
      );
    }
  }
}

module.exports = { scrapeNews };



