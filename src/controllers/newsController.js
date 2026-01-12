const News = require("../models/News");
const { scrapeNews } = require("../services/scraper");
const response = require("../utils/apiResponse");

exports.getAllNews = async (req, res) => {
  const page = parseInt(req.query.pageNumber) || 1;
  const limit = parseInt(req.query.pageSize) || 10;
  const skip = (page - 1) * limit;

  const sortField = req.query.sortBy === "likes" ? "likesCount" : "publishedAt";
  const order = req.query.order === "asc" ? 1 : -1;

  const total = await News.countDocuments();
  const news = await News.find()
    .sort({ [sortField]: order })
    .skip(skip)
    .limit(limit);

  response.success(res, news, {
    pageNumber: page,
    pageSize: limit,
    totalPages: Math.ceil(total / limit),
    totalCount: total
  });
};

exports.likeNews = async (req, res) => {
  const news = await News.findById(req.params.id);
  if (!news)
    return response.error(res, "News not found", 404);

  news.likesCount++;
  await news.save();

  response.success(res, { likesCount: news.likesCount });
};

exports.scrape = async (req, res) => {
  await scrapeNews();
  response.success(res, "Scraping completed");
};
