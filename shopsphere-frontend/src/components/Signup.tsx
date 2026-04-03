import React, { useState } from "react";
import API from "../services/api";

const SignupForm: React.FC = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await API.post("/api/auth/signup", formData);
      alert("Signup successful!");
      console.log(response.data);
    } catch (error: any) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <input
        type="text"
        name="first_name"
        placeholder="First Name"
        className="form-control mb-3"
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="last_name"
        placeholder="Last Name"
        className="form-control mb-3"
        onChange={handleChange}
        required
      />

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

      <button className="btn btn-primary w-100">Sign Up</button>
    </form>
  );
};

export default SignupForm;