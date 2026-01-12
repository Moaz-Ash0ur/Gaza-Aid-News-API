const express = require("express");
const router = express.Router();
const controller = require("../controllers/newsController");

router.get("/news", controller.getAllNews);
router.post("/news/:id/like", controller.likeNews);
router.post("/admin/scrape", controller.scrape);

module.exports = router;
