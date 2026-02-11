import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="w-64 h-screen fixed bg-slate-900 text-white p-6">
      <h2 className="text-xl font-bold mb-8">Project Portal</h2>

      <nav className="flex flex-col gap-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/projects">Projects</Link>
        <button onClick={logout} className="text-left text-red-400 mt-6">
          Logout
        </button>
      </nav>
    </div>
  );
}
