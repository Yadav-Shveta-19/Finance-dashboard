import { formatCurrency, formatDate } from "../../utils/formatters";

function TransactionTable({
  transactions,
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-slate-900">Transactions</h3>
        <p className="text-sm text-slate-500">
          Search, filter, and review your financial activity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by description or category"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-10 text-slate-500 text-sm">
          No transactions found
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-left">
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Date</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Description</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Category</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Type</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600 text-right">Amount</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-2 text-sm text-slate-700">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="py-3 px-2 text-sm text-slate-800 font-medium">
                    {transaction.description}
                  </td>
                  <td className="py-3 px-2 text-sm text-slate-600">
                    {transaction.category}
                  </td>
                  <td className="py-3 px-2 text-sm">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        transaction.type === "income"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {transaction.type}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-2 text-sm font-semibold text-right ${
                      transaction.type === "income"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionTable;