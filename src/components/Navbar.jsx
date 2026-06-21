import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Shortify
          </h1>
          <p className="text-gray-400 text-sm">
            Smart Links. Better Reach.
          </p>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition text-white font-medium"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;