import { Bell, Pencil } from "lucide-react"; // using lucide-react icons

const invoices = [
  { status: "Update Status", color: "bg-purple-500 text-white" },
  { status: "Unpaid", color: "bg-gray-200 text-gray-700" },
  { status: "Disputed", color: "bg-red-400 text-white" },
  { status: "Paid", color: "bg-green-400 text-white" },
  { status: "Paid", color: "bg-green-400 text-white" },
  { status: "Partially Paid", color: "bg-yellow-400 text-white" },
  {
    status: "Overdue",
    color: "bg-red-500 text-white",
    icon: <Bell size={14} />,
  },
  {
    status: "Awaited",
    color: "bg-orange-400 text-white",
    icon: <Bell size={14} />,
  },
  {
    status: "Draft",
    color: "bg-gray-200 text-gray-700",
    icon: <Pencil size={14} />,
  },
  { status: "Paid", color: "bg-green-400 text-white" },
];

export default function InvoiceList() {
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-medium" style={{ color: "#999999" }}>
          Your Invoices
        </h3>
        <button className="text-sm">▼</button>
      </div>
      <div className="space-y-3">
        {invoices.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center border rounded-lg px-3 py-2"
          >
            <div>
              <p className="font-medium" style={{ color: "#6B7280" }}>
                Income Trend
              </p>

              <p className="text-xs" style={{ color: "#999999" }}>
                ₹1,25,000, Due: 2024-06-15
              </p>
            </div>

            {/* Button + Icon wrapper */}
            <div className="flex items-center gap-2">
              <button
                className={`px-3 py-1 rounded-full text-xs ${item.color}`}
              >
                {item.status}
              </button>
              {item.icon && <span className="text-gray-600">{item.icon}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
