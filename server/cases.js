const express = require("express");
const router = express.Router();
const db = require("./db");

// GET all cases
router.get("/", (req, res) => {
  db.query("SELECT * FROM cases", (err, result) => {
    if (err) {
      return res.json({ error: err });
    }
    res.json(result);
  });
});
router.get("/:id/clues", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM clues WHERE case_id = ?",
    [id],
    (err, result) => {
      if (err) return res.json({ error: err });
      res.json(result);
    }
  );
});

router.get("/:id/suspects", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM suspects WHERE case_id = ?",
    [id],
    (err, result) => {
      if (err) return res.json({ error: err });
      res.json(result);
    }
  );
});

module.exports = router;