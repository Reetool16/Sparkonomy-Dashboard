import { Crown, Calendar } from "lucide-react";

export default function TimePeriodSelector() {
  return (
    <div className="bg-white rounded-xl p-4 shadow mb-6">
      <h3 className="font-medium mb-2 text-gray-500">Time Period</h3>
      <div className="flex flex-wrap gap-3 mb-3">
        <button className="flex items-center gap-1 px-4 py-2 rounded-full border text-sm text-gray-600">
          1Month
        </button>

        <button className="flex items-center gap-1 px-4 py-2 rounded-full bg-purple-500 text-white text-sm shadow">
          3Months
        </button>

        <button className="flex items-center gap-1 px-4 py-2 rounded-full border text-sm text-gray-600">
          1Year <Crown size={16} className="text-yellow-500" />
        </button>

        <button className="flex items-center gap-1 px-4 py-2 rounded-full border text-sm text-gray-600">
          <Calendar size={16} className="text-gray-500" /> Custom
        </button>
      </div>

      <input
        type="text"
        placeholder="dd:mm:yyyy - dd:mm:yyyy"
        className="w-full border rounded-md px-3 py-2 text-sm text-gray-600"
      />
    </div>
  );
}
