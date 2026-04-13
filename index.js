const express = require("express");
const cors = require("cors");
const app = express();
const port = 8000;

app.use(cors()) // for fixing cors issue
app.use(express.json()) // for parsing application/json

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const users = [
  { id: 1, name: "Alice", email: "alice@gmail.com" },
  { id: 2, name: "Bob", email: "bob@gmail.com" },
  { id: 3, name: "Charlie", email: "charlie@gmail.com" },
  { id: 4, name: "David", email: "david@gmail.com" },
  { id: 5, name: "Elara", email: "elara@gmail.com" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const {name, email} = req.body
  users.push({
    id: users.length + 1,
    name,
    email
  })
  res.json(users);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
