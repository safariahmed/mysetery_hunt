import { useState } from "react";

export default function Register({ onRegister, goToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    onRegister({
      username,
      email,
      xp: 0,
      level: 1,
      solved: 0
    });
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>🕵️ Join Mystery Hunt</h1>

        <p className="login-subtitle">
          Create your detective account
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
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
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
          onClick={handleRegister}
        >
          Create Account
        </button>

        <p
          className="register-link"
          onClick={goToLogin}
        >
          Already have an account? Login
        </p>

      </div>

    </div>
  );
}