import { useTheme } from "../context/ThemeContext";
import { transactions } from "../data/data";
import Navbar from "../components/Navbar";
import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis,
  BarChart, Bar,
} from "recharts";

export default function Dashboard() {
  const { darkMode, setDarkMode } = useTheme();
  const [role, setRole] = useState("viewer");
  const [showModal, setShowModal] = useState(false);

  const income   = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance  = income - expenses;
  const highestExpense = transactions.filter(t => t.type === "expense").sort((a, b) => b.amount - a.amount)[0];
  const totalTransactions = transactions.length;

  const chartData = [{ name: "Income", value: income }, { name: "Expenses", value: expenses }];
  const lineData  = transactions.map((t, i) => ({ name: `T${i + 1}`, amount: t.amount }));
  const barData   = [{ name: "Income", amount: income }, { name: "Expense", amount: expenses }];

  const bg        = darkMode ? "bg-[#0b1220] text-white" : "bg-gray-100 text-black";
  const card      = darkMode ? "bg-[#111827]" : "bg-white";
  const innerCard = darkMode ? "bg-[#0b1220]" : "bg-gray-100";

  return (
    <div className={`${bg} p-4 min-h-screen transition-all duration-300`}>

      {/* Header */}
      <div className="dash-header">
        <h1 className="text-2xl font-semibold tracking-tight">FinTrack Dashboard</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-1 rounded-full text-sm bg-gray-700 text-white hover:bg-gray-600 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Role */}
      <select
        className={`mb-6 p-2 rounded text-sm ${innerCard}`}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Stat Cards — 2 cols mobile, 4 cols desktop via CSS */}
      <div className="stat-grid">
        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400 text-xs">Net Balance</p>
          <h2 className="text-blue-400 text-xl font-bold mt-1">₹{balance}</h2>
        </div>
        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400 text-xs">Income</p>
          <h2 className="text-green-400 text-xl mt-1">₹{income}</h2>
        </div>
        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400 text-xs">Expense</p>
          <h2 className="text-red-400 text-xl mt-1">₹{expenses}</h2>
        </div>
        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400 text-xs">Transactions</p>
          <h2 className="text-yellow-400 text-xl mt-1">{totalTransactions}</h2>
        </div>
      </div>

      {/* Charts — 1 col mobile, 2 col tablet, 3 col desktop via CSS */}
      <div className="chart-grid">
        <div className={`${card} p-4 rounded-xl`} style={{ height: 240 }}>
          <p className="text-xs text-gray-400 uppercase mb-2">Breakdown</p>
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie data={chartData} dataKey="value">
                <Cell fill="#22c55e" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={`${card} p-4 rounded-xl`} style={{ height: 240 }}>
          <p className="text-xs text-gray-400 uppercase mb-2">Trend</p>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={lineData}>
              <XAxis dataKey="name" stroke="#888" tick={{ fontSize: 10 }} />
              <YAxis stroke="#888" tick={{ fontSize: 10 }} width={35} />
              <Tooltip />
              <Line dataKey="amount" stroke="#3b82f6" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={`${card} p-4 rounded-xl`} style={{ height: 240 }}>
          <p className="text-xs text-gray-400 uppercase mb-2">Comparison</p>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#888" tick={{ fontSize: 10 }} />
              <YAxis stroke="#888" tick={{ fontSize: 10 }} width={35} />
              <Tooltip />
              <Bar dataKey="amount" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className={`${card} p-4 rounded-xl border border-gray-700`}>
        <h2 className="text-base font-semibold mb-4">Insights</h2>
        <div className="insights-grid">
          <div className={`${innerCard} p-3 rounded`}>
            <p className="text-gray-400 text-xs">Highest Expense</p>
            <p className="text-red-400 font-semibold text-sm mt-1">
              ₹{highestExpense?.amount} ({highestExpense?.category})
            </p>
          </div>
          <div className={`${innerCard} p-3 rounded`}>
            <p className="text-gray-400 text-xs">Transactions</p>
            <p className="text-blue-400 font-semibold text-sm mt-1">{totalTransactions}</p>
          </div>
          <div className={`${innerCard} p-3 rounded`}>
            <p className="text-gray-400 text-xs">Expense Ratio</p>
            <p className="text-yellow-400 font-semibold text-sm mt-1">
              {income > 0 ? ((expenses / income) * 100).toFixed(1) : 0}%
            </p>
          </div>
          <div className={`${innerCard} p-3 rounded`}>
            <p className="text-gray-400 text-xs">Net Savings</p>
            <p className="text-green-400 font-semibold text-sm mt-1">₹{balance}</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className={`${card} p-4 rounded-xl mt-6 border border-gray-700`}>
        <h2 className="text-base font-semibold mb-4">Recent Transactions</h2>
        {transactions.slice(0, 5).map((t) => (
          <div key={t.id} className="flex justify-between items-center py-2 border-b border-gray-700">
            <div>
              <p className="text-sm">{t.category}</p>
              <p className="text-xs text-gray-400">{t.date}</p>
            </div>
            <div className={`font-semibold text-sm ${t.type === "income" ? "text-green-400" : "text-red-400"}`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </div>
          </div>
        ))}
      </div>

      {/* Admin */}
      {role === "admin" && (
        <button onClick={() => setShowModal(true)} className="mt-4 bg-blue-600 px-4 py-2 rounded text-sm">
          Add Transaction
        </button>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50" style={{ padding: "16px" }}>
          <div className={`${card} p-6 rounded-xl w-full`} style={{ maxWidth: "360px" }}>
            <h2 className="mb-4 font-bold">Add Transaction</h2>
            <input className={`w-full mb-2 p-2 ${innerCard} rounded text-sm`} placeholder="Amount" />
            <input className={`w-full mb-2 p-2 ${innerCard} rounded text-sm`} placeholder="Category" />
            <button onClick={() => setShowModal(false)} className="bg-blue-600 px-4 py-2 rounded mt-2 w-full text-sm">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
