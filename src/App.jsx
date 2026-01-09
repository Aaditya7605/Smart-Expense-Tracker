import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseChart from "./components/ExpenseChart";
import Login from "./components/Login";
import { auth } from "./firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import "./App.css";

function App() {
  const [user, loading] = useAuthState(auth);

  if (loading)
    return <div className="loading-screen">Connecting to Secure Server...</div>;

  return (
    <div className="App">
      <Navbar />
      <div className="container">
        {user ? (
          <main className="dashboard">
            <header className="welcome-header">
              <h2>Welcome, {user.email.split("@")[0]}</h2>
              <p>Manage your daily expenses securely.</p>
            </header>
            <div className="dashboard-grid">
              <section className="form-section">
                <ExpenseForm />
              </section>
              <section className="chart-section">
                <ExpenseChart />
              </section>
            </div>
          </main>
        ) : (
          <div className="login-container">
            <Login />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
