import { auth } from "../firebase/config";
import { signOut } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";

const Navbar = () => {
  const [user] = useAuthState(auth);

  return (
    <nav className="navbar">
      <h1>Expense Tracker</h1>
      {user && (
        <div className="user-nav">
          <span>{user.email}</span>
          <button className="logout-btn" onClick={() => signOut(auth)}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
