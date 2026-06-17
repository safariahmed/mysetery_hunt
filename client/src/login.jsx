import { useState } from "react";

export default function Login({ onLogin, goToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>🕵️ Mystery Hunt</h1>

        <p className="login-subtitle">
          Become the ultimate detective and solve every mystery.
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="login-btn"
          onClick={() =>
            onLogin({
              username,
              xp: 0,
              level: 1,
              solved: 0,
            })
          }
        >
          Login
        </button>

        <p
            className="register-link"
            onClick={goToRegister}
        >
            Don't have an account? Register
        </p>

      </div>

    </div>
  );
}