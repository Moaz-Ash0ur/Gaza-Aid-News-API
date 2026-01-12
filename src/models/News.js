const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true
  },
  publishedAt: {
    type: Date,
    required: true
  },
  likesCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model("News", newsSchema);
