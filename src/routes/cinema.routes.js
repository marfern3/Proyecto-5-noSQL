const express = require("express");
const mongoose = require("mongoose");
const Cinema = require("../models/Cinema");

const router = express.Router();

// GET 
router.get("/", async (req, res) => {
  const cinemas = await Cinema.find().populate("movies");
  res.json(cinemas);
});

// POST 
router.post("/", async (req, res) => {
  try {
    const cinema = await Cinema.create(req.body);
    res.status(201).json(cinema);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT 
router.put("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid cinema id" });
  }

  const updated = await Cinema.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true
  });

  if (!updated) {
    return res.status(404).json({ message: "Cinema not found" });
  }

  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid cinema id" });
  }

  const deleted = await Cinema.findByIdAndDelete(id);
  if (!deleted) {
    return res.status(404).json({ message: "Cinema not found" });
  }

  res.json({ message: "Cinema deleted", deleted });
});

module.exports = router;
