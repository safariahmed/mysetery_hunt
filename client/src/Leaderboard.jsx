export default function Leaderboard({ user }) {

  const players = [
    { name: "Alex", xp: 1200 },
    { name: "Emma", xp: 950 },
    { name: "Noah", xp: 700 },
    user, 
  ];

  const sorted = players
    .filter(Boolean)
    .sort((a, b) => b.xp - a.xp);

  return (
    <div className="container">

      <h1>🏆 Leaderboard</h1>

      {sorted.map((player, index) => (

        <div className="card" key={index}>

          <h2>
            #{index + 1} {player.name || player.username}
          </h2>

          <p>⭐ XP : {player.xp}</p>

        </div>

      ))}

    </div>
  );
}