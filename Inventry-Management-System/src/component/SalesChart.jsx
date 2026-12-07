import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4500 },
  { month: "May", sales: 6000 },
  { month: "Jun", sales: 7500 },
];

function SalesChart() {
  return (
    <div className="bg-[#222938] p-5 rounded-2xl border border-[#343b4c]">

      <h2 className="text-white text-lg font-semibold mb-5">
        Monthly Sales
      </h2>

      <div className="w-full h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" stroke="#343b4c" />

            <XAxis dataKey="month" stroke="#9ca3af" />

            <YAxis stroke="#9ca3af" />

            <Tooltip />

            <Bar
              dataKey="sales"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>
    </div>
  );
}

export default SalesChart;