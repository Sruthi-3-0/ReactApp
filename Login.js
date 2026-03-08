import React, { useState } from "react";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = () => {
    localStorage.setItem("userData", JSON.stringify({ email, password }));
    alert("Signup successful");
  };

  const login = () => {
    const data = JSON.parse(localStorage.getItem("userData"));
    if (data && data.email === email && data.password === password) {
      localStorage.setItem("user", email);
      setUser(email);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <h2>Login / Signup</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <div>
        <button onClick={signup}>Signup</button>
        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default Login;