import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", income: 4000, momGrowth: 20 },
  { month: "Feb", income: 5000, momGrowth: 30 },
  { month: "Mar", income: 7000, momGrowth: 40 },
  { month: "Apr", income: 3000, momGrowth: -20 },
  { month: "May", income: 6000, momGrowth: 50 },
  { month: "Jun", income: 2000, momGrowth: -90 },
];

export default function IncomeTrend() {
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-6">
      <h3 className="font-medium mb-2" style={{ color: "#6B7280" }}>
        Income Trend
      </h3>
      <p className="text-sm mb-4" style={{ color: "#6B7280" }}>
        Your monthly income and growth for the last 6 months.
      </p>
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#8884d8"
              tickFormatter={(val) => `$${val / 1000}k`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#a52a2a"
              domain={[-100, 100]}
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="income" fill="#8884d8" />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="momGrowth"
              stroke="#8B0000"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
