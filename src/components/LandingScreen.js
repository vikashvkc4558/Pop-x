import { useNavigate } from "react-router-dom";

export default function LandingScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80 text-center">
        <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <button
          className="w-full bg-purple-600 text-white py-2 rounded-lg mb-3 hover:bg-purple-700"
          onClick={() => navigate("/signup")}
        >
          Create Account
        </button>
        <button
          className="w-full bg-gray-200 text-purple-600 py-2 rounded-lg hover:bg-gray-300"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
