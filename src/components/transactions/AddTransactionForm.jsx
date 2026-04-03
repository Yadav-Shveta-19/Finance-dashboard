import { useState } from "react";

function AddTransactionForm({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    date: "",
    description: "",
    category: "",
    type: "expense",
    amount: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.date ||
      !formData.description ||
      !formData.category ||
      !formData.amount
    ) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      date: formData.date,
      description: formData.description,
      category: formData.category,
      type: formData.type,
      amount: Number(formData.amount),
    };

    onAddTransaction(newTransaction);

    setFormData({
      date: "",
      description: "",
      category: "",
      type: "expense",
      amount: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-slate-900">Add Transaction</h3>
        <p className="text-sm text-slate-500">
          Available only for editor role
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <div className="md:col-span-5">
          <button
            type="submit"
            className="w-full md:w-auto bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition"
          >
            Add Transaction
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTransactionForm;