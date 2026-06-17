const express = require("express");
const db = require("./db");

const router = express.Router();

router.get("/", (req, res) => {
  db.query(
    "SELECT username, score FROM users ORDER BY score DESC",
    (err, results) => {
      res.json(results);
    }
  );
});

module.exports = router;