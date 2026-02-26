import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        <h1 className="text-xl font-bold text-green-400">
          AI Repair Platform
        </h1>

        <div className="space-x-6">
          <Link to="/upload" className="hover:text-green-400">
            Upload Issue
          </Link>
          <Link to="/login" className="hover:text-green-400">
            Login
          </Link>
          <Link to="/register" className="hover:text-green-400">
            Register
          </Link>
        </div>

      </div>
    </nav>
  );
}
