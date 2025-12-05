const express = require('express');
const app = express();
const pokemonData = require('../data/results.json');

const PORT = 3000;

app.get('/ping', (_req, res) => {
  res.json({ message: 'pong' });
});

app.get('/pokemon', (_req, res) => {
  res.json(pokemonData)
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
