require("dotenv").config();
const express = require("express");

const categoriesRouter = require("./routes/categories");
const postsRouter = require("./routes/posts");
const commentsRouter = require("./routes/comments");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("cos");
});

app.use("/api/categories", categoriesRouter);
app.use("/api/posts", postsRouter);
app.use("/api/comments", commentsRouter);

app.listen(3000, () => {
  console.log("Server: http://localhost:3000");
});