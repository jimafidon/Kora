import dotenv from "dotenv";
dotenv.config();

import express from "express";
import methodOverride from "method-override";
import { fileURLToPath } from "url";
import path from "path";
import postRoutes from "./routes/posts.js";
import connectDB from "./db/connect.js";


const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


// Routes
app.use("/posts", postRoutes);

// Redirect home → posts
app.get("/", (req, res) => {
  res.redirect("/posts");
});


const startServer = async () => {
  await connectDB(process.env.MONGO_URI);

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();