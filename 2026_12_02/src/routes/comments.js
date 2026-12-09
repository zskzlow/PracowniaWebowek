const express = require("express");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const where = req.query.postId ? { postId: Number(req.query.postId) } : {};
    const comments = await prisma.comment.findMany({
      where,
      include: { post: { select: { id: true, title: true } } },
    });
    res.json(comments);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const comment = await prisma.comment.findUnique({ where: { id } });
    if (!comment) {
      const err = new Error("brak takiego komentarza");
      err.status = 404;
      return next(err);
    }
    res.json(comment);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { author, body, postId } = req.body ?? {};
    const comment = await prisma.comment.create({
      data: { author, body, postId: Number(postId) },
    });
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { author, body } = req.body ?? {};
    const data = {};
    if (author !== undefined) data.author = author;
    if (body !== undefined) data.body = body;

    const comment = await prisma.comment.update({
      where: { id },
      data,
    });
    res.json(comment);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await prisma.comment.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;