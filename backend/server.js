const express = require("express");
const cors = require("cors");
const movies = require("./data/movies.json");

const app = express();
app.use(cors());

app.get("/api/movies", (req, res) => {
  res.json(movies);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
