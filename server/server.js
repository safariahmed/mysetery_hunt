const express = require("express");
const cors = require("cors");
const db = require("./db"); // 🔥 OBLIGATOIRE

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
const casesRoutes = require("./cases");
const usersRoutes = require("./users");
const leaderboardRoutes = require("./leaderboard");

app.use("/cases", casesRoutes);
app.use("/users", usersRoutes);
app.use("/leaderboard", leaderboardRoutes);

// TEST API
app.get("/", (req, res) => {
  res.json({
    message: "Mystery Hunt API is running"
  });
});

// ⚖️ SOLVE ROUTE
app.post("/solve", (req, res) => {
  const { caseId, suspect } = req.body;

  db.query(
    "SELECT * FROM suspects WHERE case_id = ? AND name = ?",
    [caseId, suspect],
    (err, result) => {
      if (err) return res.json({ error: err });

      if (result.length > 0 && result[0].is_guilty === 1) {
        return res.json({ correct: true });
      }

      return res.json({ correct: false });
    }
  );
});

app.get("/ai/analyze/:id", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM suspects WHERE case_id = ?", [id], (err, suspects) => {
    if (err) return res.json({ error: err });

    db.query("SELECT * FROM clues WHERE case_id = ?", [id], (err2, clues) => {
      if (err2) return res.json({ error: err2 });

      let analysis = "🧠 Detective AI Report\n\n";

      analysis += "👥 Suspects analysis:\n";

      suspects.forEach(s => {
        let level = "low";

        // logique simple
        if (s.is_guilty === 1) level = "high";
        else if (s.alibi.includes("outside")) level = "medium";

        analysis += `- ${s.name}: suspicion ${level}\n`;
      });

      analysis += "\n🔍 Clues:\n";

      clues.forEach(c => {
        analysis += `- ${c.name}: ${c.description}\n`;
      });

      analysis += "\n💡 Conclusion: Check inconsistencies between alibis and clues.";

      res.json({ analysis });
    });
  });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});