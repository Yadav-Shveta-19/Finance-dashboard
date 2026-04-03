import { useMemo, useState } from "react";
import Header from "./components/layout/Header";
import SummaryCard from "./components/dashboard/SummaryCard";
import BalanceTrendChart from "./components/dashboard/BalanceTrendChart";
import SpendingPieChart from "./components/dashboard/SpendingPieChart";
import InsightsSection from "./components/dashboard/InsightsSection";
import RoleInfoCard from "./components/dashboard/RoleInfoCard";
import TransactionTable from "./components/transactions/TransactionTable";
import AddTransactionForm from "./components/transactions/AddTransactionForm";
import { initialTransactions } from "./data/mockTransactions";
import {
  getSummaryData,
  getMonthlyTrend,
  getCategoryBreakdown,
} from "./utils/calculations";
import { formatCurrency } from "./utils/formatters";

function App() {
  const [role, setRole] = useState("viewer");
  const [transactions, setTransactions] = useState(initialTransactions);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");

  const handleAddTransaction = (newTransaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (transaction) =>
          transaction.description.toLowerCase().includes(term) ||
          transaction.category.toLowerCase().includes(term)
      );
    }

    if (filterType !== "all") {
      result = result.filter((transaction) => transaction.type === filterType);
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      return sortOrder === "latest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [transactions, searchTerm, filterType, sortOrder]);

  const summaryData = getSummaryData(transactions);
  const monthlyTrendData = getMonthlyTrend(transactions);
  const categoryBreakdownData = getCategoryBreakdown(transactions);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header role={role} setRole={setRole} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <RoleInfoCard role={role} />

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <SummaryCard
            title="Total Balance"
            value={formatCurrency(summaryData.balance)}
            subtitle="Current available balance"
          />
          <SummaryCard
            title="Total Income"
            value={formatCurrency(summaryData.income)}
            subtitle="All recorded income"
          />
          <SummaryCard
            title="Total Expenses"
            value={formatCurrency(summaryData.expenses)}
            subtitle="All recorded expenses"
          />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <BalanceTrendChart data={monthlyTrendData} />
          <SpendingPieChart data={categoryBreakdownData} />
        </section>

        <InsightsSection
          transactions={transactions}
          summaryData={summaryData}
          categoryData={categoryBreakdownData}
        />

        {role === "admin" && (
          <AddTransactionForm onAddTransaction={handleAddTransaction} />
        )}

        <section>
          <TransactionTable
            transactions={filteredTransactions}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterType={filterType}
            setFilterType={setFilterType}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />
        </section>
      </main>
    </div>
  );
}

export default App;