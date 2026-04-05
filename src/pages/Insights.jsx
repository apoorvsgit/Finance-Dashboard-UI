import { useTheme } from "../context/ThemeContext";
import { transactions } from "../data/data";
import Navbar from "../components/Navbar";

export default function Insights() {
  const { darkMode } = useTheme();

  const bg    = darkMode ? "bg-[#0b1220] text-white" : "bg-gray-100 text-black";
  const card  = darkMode ? "bg-[#111827]" : "bg-white";
  const inner = darkMode ? "bg-[#0b1220]" : "bg-gray-200";

  const income   = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance  = income - expenses;
  const highestExpense = transactions.filter(t => t.type === "expense").sort((a, b) => b.amount - a.amount)[0];
  const totalTransactions = transactions.length;
  const expenseRatio = income > 0 ? ((expenses / income) * 100).toFixed(1) : 0;

  return (
    <div className={`${bg} min-h-screen p-4`}>
      <Navbar />
      <h1 className="text-2xl font-bold mb-6">Insights</h1>

      <div className={`${card} p-4 rounded-xl border`}>
        <div className="space-y-4">
          {[
            { label: "Highest Expense",    value: `₹${highestExpense?.amount}`, color: "text-red-400"    },
            { label: "Total Transactions", value: totalTransactions,             color: "text-blue-400"   },
            { label: "Expense Ratio",      value: `${expenseRatio}%`,           color: "text-yellow-400" },
            { label: "Net Savings",        value: `₹${balance}`,               color: "text-green-400"  },
          ].map(({ label, value, color }, i, arr) => (
            <div key={label} className={`flex justify-between items-center text-sm ${i < arr.length - 1 ? "border-b pb-3" : ""}`}>
              <span>{label}</span>
              <span className={`${color} font-semibold`}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="summary-grid">
        <div className={`${card} p-4 rounded-xl`}>
          <h2 className="font-semibold mb-4 text-sm">Financial Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Income</span>
              <span className="text-green-400">₹{income}</span>
            </div>
            <div className="flex justify-between">
              <span>Expense</span>
              <span className="text-red-400">₹{expenses}</span>
            </div>
          </div>
          <div className={`mt-4 w-full ${inner} rounded overflow-hidden`} style={{ height: "12px" }}>
            <div className="bg-red-500 rounded h-full" style={{ width: `${Math.min(expenseRatio, 100)}%` }} />
          </div>
        </div>

        <div className={`${card} p-4 rounded-xl`}>
          <h2 className="font-semibold mb-4 text-sm">Suggestions</h2>
          <ul className="space-y-2 text-sm">
            {["Reduce unnecessary expenses", "Maintain at least 20% savings", "Track expenses weekly", "Avoid overspending"].map(tip => (
              <li key={tip} className="flex gap-2">
                <span className="text-yellow-400">•</span>{tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
