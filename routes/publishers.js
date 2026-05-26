import express from "express";
import Publisher from "../models/Publisher.js";
import Magazine from "../models/Magazine.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, location } = req.body;

    const publisher = await Publisher.create({
      name,
      location,
    });

    res.status(201).json({
      message: "Publisher created successfully",
      publisher,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create publisher",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const publishers = await Publisher.find().sort({ createdAt: -1 });

    res.status(200).json(publishers);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get publishers",
      error: error.message,
    });
  }
});

router.get("/:id/magazines", async (req, res) => {
  try {
    const publisher = await Publisher.findById(req.params.id);

    if (!publisher) {
      return res.status(404).json({
        message: "Publisher not found",
      });
    }

    const magazines = await Magazine.find({
      publisher: req.params.id,
    }).populate("publisher");

    res.status(200).json({
      publisher,
      magazines,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get publisher magazines",
      error: error.message,
    });
  }
});

export default router;
