import express from "express";
import Article from "../models/Article.js";
import Tag from "../models/Tag.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    if (!Array.isArray(tags) || tags.length === 0) {
      return res.status(400).json({
        message: "Tags must be a non-empty array",
      });
    }

    const existingTags = await Tag.find({
      _id: {
        $in: tags,
      },
    });

    if (existingTags.length !== tags.length) {
      return res.status(404).json({
        message: "One or more tags were not found",
      });
    }

    const article = await Article.create({
      title,
      content,
      tags,
    });

    await Tag.updateMany(
      {
        _id: {
          $in: tags,
        },
      },
      {
        $addToSet: {
          articles: article._id,
        },
      },
    );

    const populatedArticle = await Article.findById(article._id).populate(
      "tags",
    );

    res.status(201).json({
      message: "Article created successfully",
      article: populatedArticle,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create article",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const articles = await Article.find()
      .populate("tags")
      .sort({ createdAt: -1 });

    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get articles",
      error: error.message,
    });
  }
});

export default router;
