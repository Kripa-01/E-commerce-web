import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">My App</h1>
        <button
          onClick={handleLogout}
          className="bg-white text-blue-600 px-4 py-1 rounded-lg font-medium hover:bg-gray-200 transition"
        >
          Logout
        </button>
      </nav>

      {/* Content */}
      <div className="flex flex-col items-center justify-center mt-20">
        <h2 className="text-3xl font-bold mb-4">Welcome to Home Page 🎉</h2>
        <p className="text-gray-600 text-lg">
          You have successfully logged in.
        </p>
      </div>

    </div>
  );
}