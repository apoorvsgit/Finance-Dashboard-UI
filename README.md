# FinTrack 

A personal finance dashboard built with React, Vite, and Tailwind CSS. Track your income, expenses, and financial insights — fully mobile responsive.

![FinTrack Dashboard](https://img.shields.io/badge/React-18-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-teal?logo=tailwindcss)

---
##  Live Demo
https://finance-dashboard-ui-two-ashen.vercel.app/

## Features

- **Dashboard** — Overview of net balance, income, expenses, and transaction count with pie, line, and bar charts
- **Transactions** — Full transaction list with table view on desktop and card view on mobile
- **Insights** — Expense ratio, highest expense, net savings, financial summary, and suggestions
- **Dark / Light Mode** — Toggle between themes, saved to localStorage
- **Admin Role** — Switch to admin to access the Add Transaction modal
- **Mobile Responsive** — Hamburger nav on mobile, stacked layouts, card-style tables

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| React Router v6 | Client-side routing |
| Recharts | Charts (Pie, Line, Bar) |
| Tailwind CSS 3 | Utility-first styling |

---

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/apoorvsgit/Finance-Dashboard-UI.git

# 2. Navigate into the project
cd fintrack

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---


## Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

---

## Customizing Data

Edit `src/data/data.js` to add your own transactions:

```js
export const transactions = [
  { id: 1, date: "2026-04-01", amount: 500,  category: "Food",   type: "expense" },
  { id: 2, date: "2026-04-02", amount: 2000, category: "Salary", type: "income"  },
  // add more here...
];
```

Each transaction needs: `id`, `date`, `amount`, `category`, and `type` (`"income"` or `"expense"`).

---

## Screenshots

>


## License

MIT — free to use and modify.
