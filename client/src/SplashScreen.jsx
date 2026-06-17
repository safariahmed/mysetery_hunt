import { useEffect, useState } from "react";

export default function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            onFinish?.();
          }, 500);

          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="splash">
      <div className="overlay" />

      <div className="splash-content">
        <h1>MYSTERY HUNT</h1>
        <p>Enquête. Réfléchis. Découvre la vérité.</p>

        <div className="loading-bar">
          <div
            className="loading-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p>{progress}%</p>
      </div>
    </div>
  );
}