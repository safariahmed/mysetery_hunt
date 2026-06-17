const express = require("express");
const db = require("./db");

const router = express.Router();

// create user
router.post("/", (req, res) => {
  const { username } = req.body;

  db.query(
    "INSERT INTO users (username) VALUES (?)",
    [username],
    (err, result) => {
      res.json({ message: "User created" });
    }
  );
});

module.exports = router;