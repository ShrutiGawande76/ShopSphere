import React, { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./Signup";
import "bootstrap/dist/css/bootstrap.min.css";

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-dark">
      <div className="card shadow-lg p-4" style={{ width: "450px", borderRadius: "20px" }}>
        
        <h2 className="text-center mb-4 text-primary">
          {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
        </h2>

        {isLogin ? <LoginForm /> : <SignupForm />}

        <div className="text-center mt-3">
          <button
            className="btn btn-link text-decoration-none"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;