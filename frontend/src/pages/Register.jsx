import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "child"
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered Successfully");
      navigate("/");
    } catch (err) {
      alert("Error registering");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-2xl shadow-2xl w-96">
        
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Create Account
        </h2>

        <input
          placeholder="Name"
          className="w-full p-2 mb-3 rounded bg-white/80 text-black"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full p-2 mb-3 rounded bg-white/80 text-black"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 rounded bg-white/80 text-black"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="w-full p-2 mb-4 rounded bg-white/80 text-black"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="care_manager">Care Manager</option>
          <option value="parent">Parent</option>
          <option value="child">Child</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 hover:bg-green-600 transition p-2 rounded text-white font-medium"
        >
          Register
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <span
            className="text-blue-300 cursor-pointer underline"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}