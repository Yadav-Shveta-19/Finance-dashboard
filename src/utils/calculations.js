export const getSummaryData = (transactions) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  return { income, expenses, balance };
};

export const getCategoryBreakdown = (transactions) => {
  const expenseTransactions = transactions.filter((t) => t.type === "expense");

  const categoryMap = {};

  expenseTransactions.forEach((transaction) => {
    if (categoryMap[transaction.category]) {
      categoryMap[transaction.category] += transaction.amount;
    } else {
      categoryMap[transaction.category] = transaction.amount;
    }
  });

  return Object.keys(categoryMap).map((category) => ({
    name: category,
    value: categoryMap[category],
  }));
};

export const getMonthlyTrend = (transactions) => {
  const monthlyMap = {};

  transactions.forEach((transaction) => {
    const month = new Date(transaction.date).toLocaleString("en-IN", {
      month: "short",
    });

    if (!monthlyMap[month]) {
      monthlyMap[month] = { month, income: 0, expenses: 0 };
    }

    if (transaction.type === "income") {
      monthlyMap[month].income += transaction.amount;
    } else {
      monthlyMap[month].expenses += transaction.amount;
    }
  });

  return Object.values(monthlyMap);
};

export const getTopSpendingCategory = (transactions) => {
  const categoryData = getCategoryBreakdown(transactions);

  if (categoryData.length === 0) return null;

  return categoryData.reduce((max, current) =>
    current.value > max.value ? current : max
  );
};