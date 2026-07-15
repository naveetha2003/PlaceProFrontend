import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);

      localStorage.removeItem("firebaseUID");

      alert("Logged out successfully");

      navigate("/login");
    } catch (error) {
      console.log(error);
      alert("Logout failed");
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-blue-700">
          PlacePro
        </Link>

        {/* Menu */}
        <ul className="flex items-center gap-8 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-600 transition">
              Home
            </Link>
          </li>

          <li>
            <Link to="/jobs" className="hover:text-blue-600 transition">
              Jobs
            </Link>
          </li>

          <li>
            <Link to="/companies" className="hover:text-blue-600 transition">
              Companies
            </Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-blue-600 transition">
              About
            </Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-3">
          <Link
            to="/login"
            className="border border-blue-700 text-blue-700 px-5 py-2 rounded-lg hover:bg-blue-700 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Register
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;