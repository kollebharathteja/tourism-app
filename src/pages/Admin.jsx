import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import AddPlaceForm from "../components/AddPlaceForm";

function Admin() {
  const loginUser = useMutation(api.users.loginUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    try {
      const res = await loginUser({ email, password });
      setUser(res);
    } catch (err) {
      alert("Login failed");
    }
  };

  // 🔐 Login UI
  if (!user) {
    return (
      <div>
        <h2>Admin Login</h2>
        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  // 🎛️ Admin Dashboard
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <AddPlaceForm userId={user._id} />
    </div>
  );
}

export default Admin;