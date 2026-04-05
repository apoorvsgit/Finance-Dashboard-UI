import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="navbar">
      <input
        placeholder="Search..."
        className="p-2 rounded bg-gray-200 text-black text-sm w-full"
        style={{ maxWidth: "240px" }}
      />
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-4 py-1 rounded-full bg-gray-700 text-white text-sm transition duration-300"
      >
        {darkMode ? "Light" : "Dark"}
      </button>
    </div>
  );
}
