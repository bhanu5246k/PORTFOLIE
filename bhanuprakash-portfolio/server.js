require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "30kb" }));
app.use(express.static(path.join(__dirname, "public")));

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: String,
  category: String,
  description: String,
  technologies: [String],
  highlights: [String],
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, { timestamps: true });

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, maxlength: 120 },
  subject: { type: String, trim: true, maxlength: 120 },
  message: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true });

const Project = mongoose.model("Project", projectSchema);
const Message = mongoose.model("Message", messageSchema);

const starterProjects = [
  {
    title: "RecruitAI",
    year: "2026",
    category: "AI / Machine Learning",
    description: "An intelligent resume screening and candidate ranking system that evaluates resumes against job descriptions.",
    technologies: ["Python", "TF-IDF", "Cosine Similarity", "Regex", "Multinomial Naive Bayes"],
    highlights: [
      "Calculated content similarity between resumes and job descriptions.",
      "Evaluated candidate match scores using 50+ sample resumes and job descriptions.",
      "Compared candidate skills with the skills required in each job description."
    ],
    featured: true,
    order: 1
  },
  {
    title: "Online Assessment Management System",
    year: "2025",
    category: "Full-stack Development",
    description: "A full-stack online assessment application for managing assessments, questions, user responses, and results.",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Built RESTful APIs for authentication and assessment management.",
      "Integrated Spring Data JPA with MySQL for data storage.",
      "Implemented automatic scoring, performance tracking, result processing, and certificate generation."
    ],
    featured: true,
    order: 2
  },
  {
    title: "YouTube Focus Mode",
    year: "2025",
    category: "Browser Extension",
    description: "A Chrome extension for distraction-free YouTube browsing by hiding selected interface elements.",
    technologies: ["HTML", "CSS", "JavaScript", "Chrome Extension APIs"],
    highlights: [
      "Added controls for comments, recommendations, navigation elements, and end-screen suggestions.",
      "Designed a popup interface to configure Focus Mode.",
      "Enabled users to toggle settings to customize their browsing experience."
    ],
    featured: true,
    order: 3
  }
];

async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI. Copy .env.example to .env and add your MongoDB connection string.");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany(starterProjects);
    console.log("Inserted starter portfolio projects");
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.get("/api/projects", async (_req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json(projects);
  } catch (error) {
    console.error("Project retrieval failed:", error.message);
    res.status(500).json({ error: "Unable to load projects right now." });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject = "", message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) return res.status(400).json({ error: "Please enter a valid email address." });

    await Message.create({ name, email, subject, message });
    res.status(201).json({ success: true, message: "Thanks for reaching out. Your message has been saved." });
  } catch (error) {
    console.error("Contact submission failed:", error.message);
    res.status(500).json({ error: "Could not send your message. Please try again later." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

connectDatabase()
  .then(() => app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`)))
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
