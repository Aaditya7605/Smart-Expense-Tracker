import { useState } from "react";
import { auth } from "../firebase/config";
import {
  useSignInWithEmailAndPassword,
  useCreateUserWithEmailAndPassword,
} from "react-firebase-hooks/auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // These hooks connect directly to the provider you just enabled
  const [signInWithEmail, user, loading, error] =
    useSignInWithEmailAndPassword(auth);
  const [createUserWithEmail, signupUser, signupLoading, signupError] =
    useCreateUserWithEmailAndPassword(auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    signInWithEmail(email, password);
  };

  return (
    <div className="login-card">
      <div className="lock-icon">🔒</div>
      <h2>Login / Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="login-btn">
          Login
        </button>
        <button
          type="button"
          className="signup-btn"
          onClick={() => createUserWithEmail(email, password)}
        >
          New User? Sign Up
        </button>
      </form>
      {error && <p className="error-text">Login failed: {error.message}</p>}
    </div>
  );
};

export default Login;
