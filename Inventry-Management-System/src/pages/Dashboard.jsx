import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Wallet,
  ShoppingBag,
  Package,
  AlertTriangle,
  TrendingUp,
  Receipt,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

import { useInventory } from "../context/InventoryContext";

function Dashboard() {
  const { productList, sales } = useInventory();

  const formatPrice = (price) => {
    return "Rs. " + Number(price || 0).toLocaleString("en-PK");
  };

  // ---------- 1. Upar wale 4 cards ke numbers ----------
  let totalRevenue = 0; // saari sales ka paisa
  let totalUnitsSold = 0; // kitne items bike
  const totalOrders = sales.length; // kitne invoices bane

  for (let i = 0; i < sales.length; i++) {
    totalRevenue = totalRevenue + Number(sales[i].total);

    for (let j = 0; j < sales[i].items.length; j++) {
      totalUnitsSold = totalUnitsSold + Number(sales[i].items[j].quantity);
    }
  }

  // ---------- 2. Stock status count (50 se kam = low stock) ----------
  let inStockCount = 0;
  let lowStock = 0;
  let outOfStock = 0;

  for (let i = 0; i < productList.length; i++) {
    const qty = Number(productList[i].quantity);

    if (qty <= 0) {
      outOfStock = outOfStock + 1;
    } else if (qty <= 50) {
      lowStock = lowStock + 1;
    } else {
      inStockCount = inStockCount + 1;
    }
  }

  const stats = { totalRevenue, totalOrders, totalUnitsSold, lowStock, outOfStock };

  // Pie chart ka data
  const stockData = [
    { name: "In Stock", value: inStockCount, color: "#10b981" },
    { name: "Low Stock", value: lowStock, color: "#f59e0b" },
    { name: "Out of Stock", value: outOfStock, color: "#f43f5e" },
  ];

  // ---------- 3. Pichhle 7 din ki revenue (area chart) ----------
  const revenueData = [];

  for (let i = 6; i >= 0; i--) {
    // i din pehle ki date (raat 12 baje se shuru)
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    dayStart.setDate(dayStart.getDate() - i);

    // agle din ki shuruaat
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);

    // Is din ke sab invoices ka total jodo
    let dayRevenue = 0;
    for (let j = 0; j < sales.length; j++) {
      const invoiceDate = new Date(sales[j].date);
      if (invoiceDate >= dayStart && invoiceDate < dayEnd) {
        dayRevenue = dayRevenue + Number(sales[j].total);
      }
    }

    revenueData.push({
      day: dayStart.toLocaleDateString("en-US", { weekday: "short" }),
      revenue: dayRevenue,
    });
  }

  // ---------- 4. Best selling products (top 5) ----------
  // Pehle har product ki total quantity jodo, e.g. { "Watch": 3, "Rice": 10 }
  const productSales = {};

  for (let i = 0; i < sales.length; i++) {
    for (let j = 0; j < sales[i].items.length; j++) {
      const item = sales[i].items[j];

      if (productSales[item.name] === undefined) {
        productSales[item.name] = 0;
      }
      productSales[item.name] = productSales[item.name] + Number(item.quantity);
    }
  }

  // Object ko list (array) mein badlo
  const topProducts = [];
  for (const name in productSales) {
    // Lamba naam chhota karo taake chart mein fit ho
    let shortName = name;
    if (name.length > 14) {
      shortName = name.substring(0, 14) + "...";
    }
    topProducts.push({ name: shortName, quantity: productSales[name] });
  }

  // Zyada bikne wale pehle, phir sirf top 5 rakho
  topProducts.sort((a, b) => b.quantity - a.quantity);
  topProducts.splice(5);

  // ---------- 5. Recent 5 invoices (naye pehle) ----------
  const recentSales = [...sales];
  recentSales.sort((a, b) => new Date(b.date) - new Date(a.date));
  recentSales.splice(5);

  const statCards = [
    {
      title: "Total Revenue",
      value: formatPrice(stats.totalRevenue),
      subtitle: "Revenue from all sales",
      icon: Wallet,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      subtitle: "Completed invoices",
      icon: ShoppingBag,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Units Sold",
      value: stats.totalUnitsSold,
      subtitle: "Total products sold",
      icon: Package,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Low Stock",
      value: stats.lowStock + stats.outOfStock,
      subtitle: `${stats.outOfStock} out of stock`,
      icon: AlertTriangle,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-[#191e2b] p-4 text-white sm:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>

          <p className="mt-1 text-xs text-gray-400">
            Monitor your store sales, products and inventory performance.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[#343b4c] bg-[#222938] px-4 py-2.5">
          <CalendarDays size={15} className="text-blue-400" />
          <span className="text-xs text-gray-300">
            {new Date().toLocaleDateString("en-PK", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="mb-2 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 shadow-xl "
            >
              <div className="flex items-center justify-between ">
                <div>
                  <p className="text-xs text-gray-400">{stat.title}</p>
                  <h2 className=" text-2xl font-bold text-white">
                    {stat.value}
                  </h2>

                  <p className="mt-2 text-[10px] text-gray-500">
                    {stat.subtitle}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-2xl">
                  <div className={`rounded-lg p-2.5 ${stat.bg}`}>
                    <Icon size={20} className={stat.color} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart + Stock Chart */}
      <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-5 xl:grid-cols-3">
        {/* Revenue Chart */}
        <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 xl:col-span-2">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Sales Revenue
              </h2>

              <p className="mt-1 text-[10px] text-gray-500">
                Daily revenue for the last 7 days
              </p>
            </div>

            <span className="flex w-fit items-center gap-1.5 rounded-lg bg-blue-500/10 px-3 py-2 text-[10px] text-blue-400">
              <TrendingUp size={13} />
              Last 7 Days
            </span>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#343b4c"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  stroke="#6b7280"
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  stroke="#6b7280"
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) =>
                    value >= 1000 ? `${value / 1000}k` : value
                  }
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#191e2b",
                    border: "1px solid #343b4c",
                    borderRadius: "10px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [formatPrice(value), "Revenue"]}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                  activeDot={{
                    r: 5,
                    fill: "#3b82f6",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Overview */}
        <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5">
          <h2 className="text-sm font-semibold text-white">Inventory Status</h2>

          <p className="mt-1 text-[10px] text-gray-500">
            Current product availability
          </p>

          <div className="relative mt-4 h-[210px]">
            {productList.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={58}
                    outerRadius={85}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {stockData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#191e2b",
                      border: "1px solid #343b4c",
                      borderRadius: "10px",
                      fontSize: "11px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-gray-500">
                No products available
              </div>
            )}
          </div>

          <div className="space-y-3">
            {stockData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />

                  <span className="text-xs text-gray-400">{item.name}</span>
                </div>

                <span className="text-xs font-semibold text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products + Recent Sales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 xl:grid-cols-2">
        {/* Top Selling Products */}
        <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5">
          <div className="mb-5">
            <h2 className="text-sm font-semibold text-white">
              Best Selling Products
            </h2>

            <p className="mt-1 text-[10px] text-gray-500">
              Products ranked by units sold
            </p>
          </div>

          {topProducts.length > 0 ? (
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topProducts}
                  layout="vertical"
                  margin={{ left: 5, right: 20 }}
                >
                  <CartesianGrid
                    stroke="#343b4c"
                    strokeDasharray="3 3"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    stroke="#6b7280"
                    tick={{ fill: "#9ca3af", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={95}
                    stroke="#6b7280"
                    tick={{ fill: "#d1d5db", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#191e2b",
                      border: "1px solid #343b4c",
                      borderRadius: "10px",
                      fontSize: "11px",
                    }}
                  />

                  <Bar
                    dataKey="quantity"
                    name="Units Sold"
                    fill="#3b82f6"
                    radius={[0, 6, 6, 0]}
                    barSize={22}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[280px] items-center justify-center text-center text-xs text-gray-500">
              No sales data yet. Generate an invoice to see your best-selling
              products.
            </div>
          )}
        </div>

        {/* Recent Sales */}
        <div className="overflow-hidden rounded-2xl border border-[#343b4c] bg-[#222938]">
          <div className="flex items-center justify-between border-b border-[#343b4c] p-5">
            <div>
              <h2 className="text-sm font-semibold text-white">Recent Sales</h2>

              <p className="mt-1 text-[10px] text-gray-500">
                Latest generated invoices
              </p>
            </div>

            <Receipt size={19} className="text-blue-400" />
          </div>

          {recentSales.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-left">
                <thead className="bg-[#202634]">
                  <tr className="text-[10px] uppercase tracking-wider text-gray-400">
                    <th className="px-4 py-3">Invoice</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {recentSales.map((invoice) => (
                    <tr
                      key={invoice.id}
                      className="border-b border-[#343b4c]/70 hover:bg-[#2b3445]"
                    >
                      <td className="px-4 py-4 text-xs font-medium text-gray-200">
                        {invoice.id}
                      </td>

                      <td className="px-4 py-4 text-[10px] text-gray-400">
                        {new Date(invoice.date).toLocaleDateString()}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-xs font-semibold text-blue-400">
                        {formatPrice(invoice.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
              <Receipt size={28} className="mb-3 text-gray-600" />

              <p className="text-xs font-medium text-gray-300">
                No sales recorded
              </p>

              <p className="mt-1 text-[10px] text-gray-500">
                Your invoices will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
