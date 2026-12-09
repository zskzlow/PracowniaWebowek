require("dotenv").config();
const express = require("express");

const categoriesRouter = require("./routes/categories");
const postsRouter = require("./routes/posts");
const commentsRouter = require("./routes/comments");
const { connectMongo } = require("./mongo");
const accessLogger = require("./middleware/accesLogger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(accessLogger)
app.use(express.json());

app.get("/", (req, res) => {
  res.send("cos");
});

app.use("/api/categories", categoriesRouter);
app.use("/api/posts", postsRouter);
app.use("/api/comments", commentsRouter);

app.use((req, res, next) => {
  const err = new Error("zly adres");
  err.status = 404;
  next(err);
});


app.use(errorHandler);

connectMongo()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server: http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("Nie udalo sie polaczyc z mongodb:", err.message);
    process.exit(1);
  });