import { useState, useEffect } from "react";

import SplashScreen from "./SplashScreen";
import Login from "./Login";
import Register from "./Register";

import Home from "./Home";
import Case from "./Case";
import Profile from "./Profile";
import Leaderboard from "./Leaderboard";

export default function App() {

  // SPLASH
  const [loading, setLoading] = useState(true);

  // LOGIN / REGISTER
  const [authPage, setAuthPage] = useState("login");

  // USER CONNECTED
  const [user, setUser] = useState(null);

  // GAME NAVIGATION
  const [page, setPage] = useState("home");

  // CASE DATA
  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [suspects, setSuspects] = useState([]);
  const [clues, setClues] = useState([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const completeLevel = (id) => {
  setCases((prev) => {
    const index = prev.findIndex(
      (level) => Number(level.id) === Number(id)
    );

    if (index === -1) return prev;

    const updated = [...prev];

    if (index < updated.length - 1) {
      updated[index + 1] = {
        ...updated[index + 1],
        locked: false,
      };
    }

    return updated;
  });
  setUser((prev) => {
    const newXp = (prev.xp || 0) + 250;

    return {
      ...prev,
      xp: newXp,
      level: Math.floor(newXp / 1000) + 1,
      solved: (prev.solved || 0) + 1,
    };
  });


  setPage("home");
};


  

  // LOAD CASES
  useEffect(() => {
    fetch("http://localhost:5000/cases")
      .then((res) => res.json())
      .then((data) => {const fixed =data.map((levels,index)=>({
        ...levels,
        locked: index!==0,
      }))
      setCases(fixed);
    })
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    console.log(cases);
  }, [cases]);

  // LOAD SUSPECTS + CLUES
  useEffect(() => {

    if (!selectedCase?.id) return;

    fetch(
      `http://localhost:5000/cases/${selectedCase.id}/suspects`
    )
      .then((res) => res.json())
      .then((data) => setSuspects(data));

    fetch(
      `http://localhost:5000/cases/${selectedCase.id}/clues`
    )
      .then((res) => res.json())
      .then((data) => setClues(data));

  }, [selectedCase]);

  const openCase = (c) => {
    setSelectedCase(c);
    setPage("case");
  };

  // SPLASH SCREEN
  if (loading) {
    return (
      <SplashScreen
        onFinish={() => setLoading(false)}
      />
    );
  }

  // AUTHENTIFICATION
  if (!user) {

    if (authPage === "login") {
      return (
        <Login
          onLogin={(userData) => {
            setUser(userData);
            setPage("home");
          }}
          goToRegister={() =>
            setAuthPage("register")
          }
        />
      );
    }

    return (
      <Register
        onRegister={(userData) => {
          setUser(userData);
          setPage("home");
        }}
        goToLogin={() =>
          setAuthPage("login")
        }
      />
    );
  }

  return (
    <div>

      {/* NAVBAR */}

      <nav className="nav">

        <button
          onClick={() => setPage("home")}
        >
          🏠 Home
        </button>

        <button
          onClick={() => setPage("profile")}
        >
          👤 Profile
        </button>

        <button
          onClick={() => setPage("leaderboard")}
        >
          🏆 Leaderboard
        </button>

      </nav>

      {/* HOME */}

      {page === "home" && (
        <Home
          levels={cases}
          openCase={openCase}
        />
      )}

      {/* CASE */}

      {page === "case" &&
        selectedCase && (
          <Case
            selectedCase={selectedCase}
            suspects={suspects}
            clues={clues}
            onFinish={completeLevel}
          />
      )}
      

      {/* PROFILE */}

      {page === "profile" && (
        <Profile
          user={user}
        />
      )}

      {/* LEADERBOARD */}

      {page === "leaderboard" && (
        <Leaderboard user={user} />
      )}

    </div>
  );
}

