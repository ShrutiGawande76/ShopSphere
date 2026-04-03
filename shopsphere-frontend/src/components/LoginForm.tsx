import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";


const LoginForm: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await API.post("/api/auth/login", formData);

      localStorage.setItem("token", response.data.token);
      alert("Login successful!");

      navigate("/home");

      console.log(response.data);
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="form-control mb-3"
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="form-control mb-3"
        onChange={handleChange}
        required
      />

      <button className="btn btn-success w-100">Login</button>
    </form>
  );
};

export default LoginForm;