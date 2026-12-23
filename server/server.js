require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    return res.json({ success: true });
  }
  res.status(401).json({ success: false });
});
 
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err.message));

const Resource = mongoose.model("Resource", {
  title: String,
  category: String,
  description: String,
});

app.get("/api/resources", async (req, res) => {
  try {
    const list = await Resource.find();
    res.json(list.map((r) => ({
      id: r._id,
      title: r.title,
      category: r.category,
      description: r.description,
    })));
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

app.post("/api/resources", async (req, res) => {
  try {
    const { title, category, description } = req.body;
    await Resource.create({ title, category, description });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});