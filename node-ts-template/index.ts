import express, { Request, Response } from "express";
import pokemonData from "../data/results.json";

const app = express();
const PORT = 3000;

app.get("/ping", (_req: Request, res: Response) => {
  res.json({ message: "pong" });
});

app.get("/pokemon", (_req: Request, res: Response) => {
  res.json(pokemonData);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
