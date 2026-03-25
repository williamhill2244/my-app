"use client";

import { FormEvent, useMemo, useState } from "react";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
};

const CATEGORIES = ["Food", "Transport", "Entertainment", "Shopping", "Bills", "Health", "Other"];

export default function Home() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [error, setError] = useState("");

  const total = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const parsedAmount = Number(amount);
    if (!title.trim() || !category || !date || parsedAmount <= 0) {
      setError("Please fill in all fields and enter a positive amount.");
      return;
    }

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: parsedAmount,
      category,
      date,
    };

    setExpenses((current) => [newExpense, ...current]);
    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };

  const handleDelete = (id: string) => {
    setExpenses((current) => current.filter((item) => item.id !== id));
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Expense Tracker
        </h1>
        <p className="mt-1 text-sm text-foreground/60">
          Track what you spend and keep a running total.
        </p>
      </div>

      {/* Summary card */}
      <div className="mb-8 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg">
        <p className="text-sm font-medium uppercase tracking-wider text-white/80">
          Total Spent
        </p>
        <p className="mt-1 text-4xl font-extrabold tabular-nums">
          ${total.toFixed(2)}
        </p>
        <p className="mt-1 text-sm text-white/70">
          {expenses.length} expense{expenses.length !== 1 && "s"} recorded
        </p>
      </div>

      {/* Add expense form */}
      <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 shadow-sm dark:bg-foreground/[0.04]">
        <h2 className="mb-4 text-lg font-semibold">Add Expense</h2>
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Title (e.g. Groceries)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 sm:col-span-2"
          />
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <option value="" disabled>
              Category
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50 sm:col-span-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] sm:col-span-2"
          >
            Add Expense
          </button>
          {error && (
            <p className="text-sm text-red-500 sm:col-span-2">{error}</p>
          )}
        </form>
      </div>

      {/* Expense list */}
      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Recent Expenses</h2>
        {expenses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-foreground/15 py-12 text-center">
            <p className="text-sm text-foreground/50">
              No expenses yet. Add your first one above.
            </p>
          </div>
        ) : (
          <ul className="grid gap-3">
            {expenses.map((expense) => (
              <li
                key={expense.id}
                className="group flex items-center justify-between gap-4 rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 transition hover:border-foreground/20 hover:shadow-sm dark:bg-foreground/[0.04]"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{expense.title}</p>
                  <p className="mt-0.5 flex flex-wrap gap-x-2 text-xs text-foreground/50">
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-400">
                      {expense.category}
                    </span>
                    <span>{expense.date}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-lg font-semibold tabular-nums">
                    ${expense.amount.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(expense.id)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-500 opacity-0 transition hover:bg-red-500/10 group-hover:opacity-100"
                    aria-label={`Delete ${expense.title}`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
