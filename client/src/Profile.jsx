export default function Profile({ user }) {
  const xp = user?.xp || 0;
  const level = user?.level || 1;
  const solved = user?.solved || 0;

  // XP progression
  const progress = xp % 1000;

  // Ranks system
  const ranks = {
    1: "🔍 Junior Detective",
    2: "🕵️ Detective",
    3: "🎯 Senior Detective",
    4: "🧩 Investigator",
    5: "🕵️‍♂️ Expert Investigator",
    6: "🔎 Crime Analyst",
    7: "⚖️ Case Specialist",
    8: "🏆 Master Detective",
    9: "👑 Elite Detective",
    10: "🌟 Legendary Detective",
  };

  const rank = ranks[level] || "🌟 Legendary Detective";

  return (
    <div className="container">

      <h1>👤 Profile</h1>

      {/* USER CARD */}
      <div className="card">

        <h2>{user?.username}</h2>

        <p>⭐ XP : {xp}</p>
        <p>🏅 Level : {level}</p>
        <p>🎖️ Rank : {rank}</p>
        <p>📁 Cases Solved : {solved}</p>

        {/* XP BAR */}
        <div className="xp-bar">
          <div
            className="xp-fill"
            style={{
              width: `${(progress / 1000) * 100}%`,
            }}
          />
        </div>

        <p>{progress} / 1000 XP</p>

      </div>

      {/* ACHIEVEMENTS */}
      <div className="card">

        <h3>🏆 Achievements</h3>

        <p>
          {solved >= 1 ? "✅" : "🔒"} First Investigation
        </p>

        <p>
          {solved >= 5 ? "✅" : "🔒"} Solve 5 Cases
        </p>

        <p>
          {solved >= 10 ? "✅" : "🔒"} Master Detective
        </p>

      </div>

    </div>
  );
}