export default function Home({ levels, openCase }) {
  return (
    <div className="container">

      <h1>🕵️ Mystery Hunt</h1>

      <div className="levels-grid">
        

        {levels.map((level, index) => (
          <div
            key={level.id}
            className={`level-card ${level.locked ? "locked" : ""}`}
            onClick={() => {
              if (!level.locked) {
                openCase(level);
              }
            }}
          >

            <h2>Level {index + 1}</h2>

            <p>{level.title}</p>

            <h3>
              {level.locked ? "🔒 Locked" : "🔓 Unlocked"}
            </h3>

          </div>
        ))}

      </div>

    </div>
  
  );
}