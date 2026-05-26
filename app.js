import express from "express";
import "dotenv/config";

import { connectToDatabase } from "./config/db.js";

import publishersRouter from "./routes/publishers.js";
import magazinesRouter from "./routes/magazines.js";
import tagsRouter from "./routes/tags.js";
import articlesRouter from "./routes/articles.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Mongoose Relationships API is running",
    relationships: {
      oneToMany: "Publisher -> Magazine",
      manyToMany: "Tag <-> Article",
    },
    endpoints: {
      publishers: "/publishers",
      magazines: "/magazines",
      tags: "/tags",
      articles: "/articles",
    },
  });
});

app.use("/publishers", publishersRouter);
app.use("/magazines", magazinesRouter);
app.use("/tags", tagsRouter);
app.use("/articles", articlesRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

async function startServer() {
  try {
    await connectToDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
