const express = require("express");
const db = require("./db");
const { analyzeCase } = require("./utils");

const router = express.Router();

router.get("/analyze/:id", (req, res) => {
  const id = req.params.id;

  // 🔍 récupérer case
  db.query("SELECT * FROM cases WHERE id=?", [id], (err, caseData) => {
    if (err) return res.json({ error: err });

    // 👥 suspects
    db.query("SELECT * FROM suspects WHERE case_id=?", [id], (err2, suspects) => {
      if (err2) return res.json({ error: err2 });

      // 🔍 clues
      db.query("SELECT * FROM clues WHERE case_id=?", [id], (err3, clues) => {
        if (err3) return res.json({ error: err3 });

        // 🧠 IA LOGIC (centralisée)
        const result = analyzeCase(caseData[0], suspects, clues);

        res.json({ analysis: result });
      });
    });
  });
});

module.exports = router;