import express from "express";
import Magazine from "../models/Magazine.js";
import Publisher from "../models/Publisher.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { title, issueNumber, publisher } = req.body;

    const existingPublisher = await Publisher.findById(publisher);

    if (!existingPublisher) {
      return res.status(404).json({
        message: "Publisher not found",
      });
    }

    const magazine = await Magazine.create({
      title,
      issueNumber,
      publisher,
    });

    const populatedMagazine = await magazine.populate("publisher");

    res.status(201).json({
      message: "Magazine created successfully",
      magazine: populatedMagazine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create magazine",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const magazines = await Magazine.find()
      .populate("publisher")
      .sort({ createdAt: -1 });

    res.status(200).json(magazines);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get magazines",
      error: error.message,
    });
  }
});

export default router;
