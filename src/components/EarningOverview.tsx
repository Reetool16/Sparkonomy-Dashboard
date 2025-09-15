export default function EarningsOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500 text-sm" style={{ color: "#999999" }}>
          {" "}
          Total Earnings
        </p>
        <p className="text-xl font-bold text-purple-600">$1,25,000</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500 text-sm" style={{ color: "#999999" }}>
          Payment Awaited
        </p>
        <p className="text-lg font-bold text-purple-600">$25,000</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500 text-sm" style={{ color: "#999999" }}>
          Payment Overdue
        </p>
        <p className="text-lg font-bold text-purple-600">$25,000</p>
      </div>
    </div>
  );
}
