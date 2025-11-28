import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [data, setData] = useState({ email: "", password: "" });

  const login = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:3000/auth/login", data);
    alert("Login successful");
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={login}>
        <input placeholder="Email" onChange={(e) => setData({ ...data, email: e.target.value })}/>
        <input placeholder="Password" type="password" onChange={(e) => setData({ ...data, password: e.target.value })}/>
        <button>Login</button>
      </form>
    </div>
  );
}
