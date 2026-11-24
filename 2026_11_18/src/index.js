require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

app.get('/posts', async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { category: true, comments: true },
  });
  res.json(posts);
});

app.post('/categories', async (req, res) => {
  const category = await prisma.category.create({ data: { name: req.body.name } });
  res.status(201).json(category);
});

app.listen(3000, () => {
  console.log('Server: http://localhost:3000');
});