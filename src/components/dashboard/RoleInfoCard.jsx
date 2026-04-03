function RoleInfoCard({ role }) {
  const isAdmin = role === "admin";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h3 className="text-lg font-semibold text-slate-900 mb-2">
        Role-Based Access
      </h3>

      <p className="text-sm text-slate-600 mb-4">
        Current role:{" "}
        <span className="font-semibold text-slate-900 capitalize">{role}</span>
      </p>

      <div
        className={`rounded-xl px-4 py-3 text-sm font-medium ${
          isAdmin
            ? "bg-green-50 text-green-700 border border-green-200"
            : "bg-blue-50 text-blue-700 border border-blue-200"
        }`}
      >
        {isAdmin
          ? "Admin access enabled: You can add new transactions and monitor financial insights."
          : "Viewer access enabled: You can view dashboard insights, charts, and transactions in read-only mode."}
      </div>
    </div>
  );
}

export default RoleInfoCard;