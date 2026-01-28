const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let games = [];
let id = 1;


app.post("/games", (req, res) => {
  const game = { id: id++, name: req.body.name };
  games.push(game);
  res.json(game);
});


app.get("/games", (req, res) => {
  res.json(games);
});


app.put("/games/:id", (req, res) => {
  const game = games.find(g => g.id == req.params.id);
  if (!game) return res.status(404).send("Game not found");
  game.name = req.body.name;
  res.json(game);
});


app.delete("/games/:id", (req, res) => {
  games = games.filter(g => g.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
