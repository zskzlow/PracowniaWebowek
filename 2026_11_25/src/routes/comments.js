const express = require("express");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const where = req.query.postId ? { postId: Number(req.query.postId) } : {};
    const comments = await prisma.comment.findMany({
      where,
      include: { post: { select: { id: true, title: true } } },
    });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const comment = await prisma.comment.findUnique({ where: { id } });
    if (!comment)
      return res.status(404).json({ error: "brak takiego komentarza" });
    res.json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { author, body, postId } = req.body;
    const comment = await prisma.comment.create({
      data: { author, body, postId: Number(postId) },
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { author, body } = req.body;
    const data = {};
    if (author !== undefined) data.author = author;
    if (body !== undefined) data.body = body;

    const comment = await prisma.comment.update({
      where: { id },
      data,
    });
    res.json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.comment.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;