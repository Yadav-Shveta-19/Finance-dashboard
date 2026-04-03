function InsightsSection({ transactions, summaryData, categoryData }) {
  const expenseCategories = categoryData.filter((item) => item.value > 0);

  const highestSpending =
    expenseCategories.length > 0
      ? expenseCategories.reduce((max, item) =>
          item.value > max.value ? item : max
        )
      : null;

  const savings = summaryData.balance;
  const savingsRate =
    summaryData.income > 0
      ? ((savings / summaryData.income) * 100).toFixed(1)
      : 0;

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h3 className="text-sm font-medium text-slate-500 mb-2">
          Highest Spending Category
        </h3>
        <p className="text-2xl font-bold text-slate-900">
          {highestSpending ? highestSpending.name : "N/A"}
        </p>
        <p className="text-sm text-slate-500 mt-2">
          Your top expense category based on current records
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h3 className="text-sm font-medium text-slate-500 mb-2">
          Net Savings
        </h3>
        <p className="text-2xl font-bold text-green-600">
          ₹{summaryData.balance.toLocaleString("en-IN")}
        </p>
        <p className="text-sm text-slate-500 mt-2">
          You saved {savingsRate}% of your total income
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h3 className="text-sm font-medium text-slate-500 mb-2">
          Total Transactions
        </h3>
        <p className="text-2xl font-bold text-slate-900">
          {transactions.length}
        </p>
        <p className="text-sm text-slate-500 mt-2">
          Includes both income and expense records
        </p>
      </div>
    </section>
  );
}

export default InsightsSection;