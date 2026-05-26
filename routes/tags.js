import express from "express";
import Tag from "../models/Tag.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    const tag = await Tag.create({
      name,
    });

    res.status(201).json({
      message: "Tag created successfully",
      tag,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create tag",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const tags = await Tag.find().populate("articles").sort({ createdAt: -1 });

    res.status(200).json(tags);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get tags",
      error: error.message,
    });
  }
});

export default router;
