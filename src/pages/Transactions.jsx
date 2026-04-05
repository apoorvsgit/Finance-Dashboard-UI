import { useTheme } from "../context/ThemeContext";
import Navbar from "../components/Navbar";
import { transactions } from "../data/data";

export default function Transactions() {
  const { darkMode } = useTheme();

  const bg    = darkMode ? "bg-[#0b1220] text-white" : "bg-gray-100 text-black";
  const card  = darkMode ? "bg-[#111827]" : "bg-white";
  const hover = darkMode ? "hover:bg-[#1f2937]" : "hover:bg-gray-200";

  return (
    <div className={`${bg} min-h-screen p-4`}>
      <Navbar />
      <h1 className="text-2xl font-bold mb-6">Transactions</h1>

      {/* Desktop table */}
      <div className={`${card} rounded-xl overflow-hidden tx-table`}>
        <div className="grid grid-cols-4 px-4 py-3 text-gray-400 text-xs border-b">
          <span>Date</span>
          <span>Amount</span>
          <span>Category</span>
          <span>Type</span>
        </div>
        {transactions.map((t) => (
          <div key={t.id} className={`grid grid-cols-4 px-4 py-3 border-b items-center ${hover} transition text-sm`}>
            <span>{t.date}</span>
            <span className={`font-semibold ${t.type === "income" ? "text-green-400" : "text-red-400"}`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </span>
            <span className="bg-gray-700 px-2 py-1 rounded text-xs" style={{ width: "fit-content" }}>
              {t.category}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs ${t.type === "income" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
              style={{ width: "fit-content" }}>
              {t.type}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="tx-cards">
        {transactions.map((t) => (
          <div key={t.id} className={`${card} p-4 rounded-xl`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span className="font-semibold text-sm">{t.category}</span>
              <span className="text-xs text-gray-400">{t.date}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${t.type === "income" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
                style={{ width: "fit-content" }}>
                {t.type}
              </span>
            </div>
            <span className={`font-bold text-base ${t.type === "income" ? "text-green-400" : "text-red-400"}`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </span>
          </div>
        ))}
      </div>

      {transactions.length === 0 && (
        <p className="text-center mt-6 text-gray-400">No transactions found</p>
      )}
    </div>
  );
}
