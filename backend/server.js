require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (defaulting to localhost if not provided in .env)
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/experimentDB";

mongoose
  .connect(mongoURI)
  .then(() => console.log("MongoDB connected locally!"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Basic Mongoose Model
const ItemSchema = new mongoose.Schema({
  name: String,
  description: String,
});

const Item = mongoose.model("Item", ItemSchema);

// Routes
app.get("/api/", (req, res) => {
  res.send("Backend is running! Try /api/items");
});

// GET all items
app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new item
app.post("/api/items", async (req, res) => {
  const { name, description } = req.body;
  try {
    const newItem = new Item({ name, description });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
