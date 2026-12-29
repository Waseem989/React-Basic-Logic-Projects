
import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
} from "recharts";

import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Target,
  List, 
  ListTodo
} from "lucide-react";

// ==============================
// INITIAL HABITS
// ==============================

const initialHabits = [
  { id: 1, name: "Wake up 7:00 AM", priority: "High" },
  { id: 2, name: "Drink 3L", priority: "High" },
  { id: 3, name: "Workout ", priority: "High" },
  { id: 4, name: "2h Deep Work ", priority: "High" },
  { id: 5, name: "Read 20 pages", priority: "Medium" },
  { id: 6, name: "No screens before sleep", priority: "Medium" },

];

const BLUE = "#12365f";
const LIGHT_BLUE = "#245481";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// ==============================
// CALENDAR FUNCTION
// ==============================

function getCalendar(year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dates = Array.from({ length: daysInMonth }, (_, index) => {
    const date = new Date(year, month, index + 1);

    return {
      day: index + 1,
      weekday: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      week: Math.floor(
        (index + (new Date(year, month, 1).getDay() + 6) % 7) / 7
      ) + 1,
    };
  });

  const weeks = [];

  dates.forEach((date) => {
    const lastWeek = weeks[weeks.length - 1];

    if (!lastWeek || lastWeek[0].week !== date.week) {
      weeks.push([date]);
    } else {
      lastWeek.push(date);
    }
  });

  return { dates, weeks };
}

// ==============================
// MAIN APP
// ==============================

export default function App() {
  // Calendar settings
  const currentYear = new Date().getFullYear();

  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(new Date().getMonth());

  // Habit states
  const [habits, setHabits] = useState(initialHabits);
  const [completed, setCompleted] = useState({});

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  // Form states
  const [newHabit, setNewHabit] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");

  // ==============================
  // CALENDAR DATA
  // ==============================

  const { dates, weeks } = useMemo(
    () => getCalendar(year, month),
    [year, month]
  );

  // ==============================
  // CHECKBOX FUNCTIONS
  // ==============================

  const isDone = (habitId, day) => {
    return !!completed[
      `${habitId}-${year}-${month}-${day}`
    ];
  };

  const toggleHabit = (habitId, day) => {
    const key = `${habitId}-${year}-${month}-${day}`;

    setCompleted((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // ==============================
  // PRIORITY COLORS
  // ==============================

  const getPriorityColor = (priority) => {
    if (priority === "High") return "bg-red-500";
    if (priority === "Medium") return "bg-amber-500";

    return "bg-green-500";
  };

  // ==============================
  // HABIT CRUD
  // ==============================

  const addHabit = () => {
    if (!newHabit.trim()) return;

    if (editingHabit) {
      setHabits((prev) =>
        prev.map((habit) =>
          habit.id === editingHabit.id
            ? {
                ...habit,
                name: newHabit.trim(),
                priority: newPriority,
              }
            : habit
        )
      );
    } else {
      setHabits((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: newHabit.trim(),
          priority: newPriority,
        },
      ]);
    }

    setNewHabit("");
    setNewPriority("Medium");
    setEditingHabit(null);
    setShowAddModal(false);
  };

  const openAddModal = () => {
    setEditingHabit(null);
    setNewHabit("");
    setNewPriority("Medium");
    setShowAddModal(true);
  };

  const openEditModal = (habit) => {
    setEditingHabit(habit);
    setNewHabit(habit.name);
    setNewPriority(habit.priority);
    setShowAddModal(true);
  };

  const deleteHabit = (id) => {
    if (!window.confirm("Are you sure you want to delete this habit?")) {
      return;
    }

    setHabits((prev) =>
      prev.filter((habit) => habit.id !== id)
    );
  };

  // ==============================
  // INDIVIDUAL HABIT PROGRESS
  // ==============================

  const getHabitDone = (habitId) => {
    return dates.filter((date) =>
      isDone(habitId, date.day)
    ).length;
  };

  const performance = habits.map((habit) => {
    const done = getHabitDone(habit.id);
    const goal = dates.length;
    const left = goal - done;

    return {
      ...habit,
      goal,
      done,
      left,
      progress: goal
        ? Math.round((done / goal) * 100)
        : 0,
    };
  });

  // ==============================
  // OVERALL MONTHLY STATS
  // ==============================

  const totalGoal = habits.length * dates.length;

  const totalCompleted = performance.reduce(
    (total, habit) => total + habit.done,
    0
  );

  const totalLeft = totalGoal - totalCompleted;

  const overallProgress = totalGoal
    ? Math.round((totalCompleted / totalGoal) * 100)
    : 0;

  // ==============================
  // DAILY PROGRESS
  // ==============================

  const dailyData = dates.map((date) => {
    const done = habits.filter((habit) =>
      isDone(habit.id, date.day)
    ).length;

    return {
      day: date.day,
      completed: done,
      total: habits.length,
      left: habits.length - done,
      progress: habits.length
        ? Math.round((done / habits.length) * 100)
        : 0,
    };
  });

  // ==============================
  // WEEKLY PROGRESS
  // ==============================

  const weeklyData = weeks.map((week, index) => {
    const possible = week.length * habits.length;

    const done = week.reduce((total, date) => {
      return (
        total +
        habits.filter((habit) =>
          isDone(habit.id, date.day)
        ).length
      );
    }, 0);

    return {
      week: `Week ${index + 1}`,
      completed: done,
      total: possible,
      left: possible - done,
      progress: possible
        ? Math.round((done / possible) * 100)
        : 0,
    };
  });

  // ==============================
  // TOP 10 HABITS
  // ==============================

  const topHabits = [...performance]
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 10);

  // ==============================
  // TOOLTIP COMPONENTS
  // ==============================

  const DailyTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const data = payload[0].payload;

    return (
      <div className="rounded border bg-white p-3 text-xs shadow-lg">
        <p className="mb-1 font-bold">
          {months[month]} {data.day}
        </p>

        <p className="text-green-700">
          Completed: {data.completed}
        </p>

        <p>Pending: {data.left}</p>

        <p>Total tasks: {data.total}</p>

        <p className="mt-1 font-bold text-[#12365f]">
          Progress: {data.progress}%
        </p>
      </div>
    );
  };

  const WeeklyTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const data = payload[0].payload;

    return (
      <div className="rounded border bg-white p-3 text-xs shadow-lg">
        <p className="font-bold">{data.week}</p>
        <p className="text-green-700">
          Completed: {data.completed}
        </p>
        <p>Pending: {data.left}</p>
        <p>Total tasks: {data.total}</p>
        <p className="font-bold text-[#12365f]">
          Progress: {data.progress}%
        </p>
      </div>
    );
  };

  // ==============================
  // UI
  // ==============================

  return (
    <main className="min-h-screen bg-[#edf0f4] p-2 md:p-4">

      <div className="mx-auto max-w-[1900px] overflow-hidden rounded-lg border border-gray-300 bg-white shadow-lg">

        {/* ================================= */}
        {/* TOP DASHBOARD */}
        {/* ================================= */}

        <section className="grid grid-cols-1 items-start gap-2 p-2 lg:grid-cols-[200px_1.6fr_1fr_1.3fr]">

          {/* TRACKER + CALENDAR SETTINGS */}

          <div className="overflow-hidden border border-gray-200">

            <div className="bg-[#125f57] px-3 py-4 text-center text-white">
              <h1 className="text-xl font-black tracking-wide">
                HABIT TRACKER
              </h1>
              
            </div>

            <div className="bg-[#12365f] py-2 text-center text-sm font-bold text-white border-2 ">
              CALENDAR SETTINGS
            </div>

            <div className="space-y-3 bg-white px-3 py-2">

              <label className="flex items-center justify-between gap-2 text-sm">
                <span className="font-bold text-white bg-[#12365f] p-2 rounded-xl ">
                  Year
                </span>

                <select
                  value={year}
                  onChange={(e) =>
                    setYear(Number(e.target.value))
                  }
                  className="rounded border bg-gray-50 p-1 outline-none"
                >
                  {[currentYear - 1, currentYear].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center justify-between gap-2 text-sm">
                <span className="font-bold text-white bg-[#12365f] p-2 rounded-xl ">
                  Month
                </span>

                <select
                  value={month}
                  onChange={(e) =>
                    setMonth(Number(e.target.value))
                  }
                  className="rounded border bg-gray-50 p-1 outline-none"
                >
                  {months.map((m, i) => (
                    <option key={m} value={i}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>

            </div>

            <div className="bg-[#125f56] p-2 text-center text-xs font-bold text-white">
              HABIT MANAGEMENT
            </div>

            <div className="p-3">
              <button
                onClick={openAddModal}
                className="flex w-full items-center justify-center gap-2 rounded bg-[#12365f] p-3 text-sm font-bold text-white transition hover:bg-[#617286]"
              >
                <Plus size={16} />
                ADD NEW HABIT
              </button>
            </div>

          </div>

          {/* DAILY PROGRESS */}

          <section className="min-w-0 border border-gray-200">

            <h2 className="bg-[#125f56] p-2 text-center text-sm font-bold text-white">
              Daily Progress
            </h2>

            <div className="h-[280px] p-1">

              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dailyData}
                  margin={{
                    top: 10,
                    right: 5,
                    left: -20,
                    bottom: 5,
                  }}
                >
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 9 }}
                    interval={0}
                  />
                

                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 9 }}
                    tickFormatter={(value) => `${value}%`}
                  />

                  <Tooltip content={<DailyTooltip />} />

                  <Bar
                    dataKey="progress"
                    fill={BLUE}
                    radius={[2, 2, 0, 0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>
          </section>

          {/* WEEKLY PROGRESS */}

          <section className="min-w-0 border border-gray-200">

            <div className="flex items-center justify-between bg-[#125f56] px-3 py-2 text-white">
              <h2 className="text-sm font-bold">
                Weekly Progress
              </h2>

              <span className="rounded bg-white/15 px-2 py-1 text-xs">
                Total: {weeks.length} Weeks
              </span>
            </div>

            <div className="h-[280px] p-1">

              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={weeklyData}
                  margin={{
                    top: 10,
                    right: 5,
                    left: -20,
                    bottom: 5,
                  }}
                >
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 9 }}
                  />

                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 9 }}
                    tickFormatter={(value) => `${value}%`}
                  />

                  <Tooltip content={<WeeklyTooltip />} />

                  <Bar
                    dataKey="progress"
                    fill={BLUE}
                    radius={[3, 3, 0, 0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>
          </section>

          {/* OVERALL STATS */}

          <section className="min-w-0 border border-gray-200">

            <h2 className="bg-[#125f56] p-2 text-center text-sm font-bold text-white">
              Overall Status
            </h2>

            <div className="flex min-h-[280px] items-center justify-between gap-2 p-2">

              {/* GOAL COMPLETED LEFT */}

              <div className="flex w-[24%] flex-col gap-2 text-center">

                {[
                  {
                    label: "Goal",
                    value: totalGoal,
                    color: "bg-[#12365f]",
                    textColor: "text-[#12365f]",
                  },
                  {
                    label: "Completed",
                    value: totalCompleted,
                    color: "bg-green-600",
                    textColor: "text-green-700",
                  },
                  {
                    label: "Left",
                    value: totalLeft,
                    color: "bg-red-400",
                    textColor: "text-red-600",
                  },
                ].map(({ label, value, color, textColor }) => (
                  <div
                    key={label}
                    className="overflow-hidden rounded border border-gray-200"
                  >
                    <h3 className={`${color} p-1 text-xs font-bold text-white`}>
                      {label}
                    </h3>

                    <p className={`bg-gray-50 p-1 text-lg font-bold ${textColor}`}>
                      {value}
                    </p>
                  </div>
                ))}

              </div>

              {/* DONUT CHART */}

              <div className="relative h-[220px] min-w-0 flex-1">

                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>

                    <Pie
                      data={[
                        { name: "Completed", value: totalCompleted },
                        { name: "Left", value: totalLeft },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="65%"
                      outerRadius="90%"
                      startAngle={90}
                      endAngle={-270}
                      stroke="none"
                    >
                      <Cell fill="#16a34a" />
                      <Cell fill="#ef4424" />
                    </Pie>

                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-[#12365f]">
                    {overallProgress}%
                  </span>
                </div>

              </div>

            </div>

          </section>

        </section>

        {/* ================================= */}
        {/* MONTHLY TRACKER + PERFORMANCE */}
        {/* ================================= */}

        <section className="grid grid-cols-1 gap-2 px-2 pb-3 xl:grid-cols-[minmax(0,1fr)_330px]">

          {/* MONTHLY HABIT TRACKER */}

          <div className="min-w-0 border border-gray-200">

            <h2 className="bg-[#125f56] p-2 text-center text-sm font-bold text-white">
              Monthly Habit Tracker
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full min-w-max border-collapse text-center text-xs">

                <thead>

                  <tr className="bg-[#12365f] text-white">

                    <th
                      rowSpan={2}
                      className="sticky left-0 z-20 min-w-[185px] border border-white p-2"
                    >
                      Habit List
                    </th>

                    {weeks.map((week, index) => (
                      <th
                        key={index}
                        colSpan={week.length}
                        className="border border-white p-1"
                      >
                        Week {index + 1}
                      </th>
                    ))}

                  </tr>

                  <tr className="bg-[#245481] text-white">

                    {dates.map((date) => (
                      <th
                        key={date.day}
                        className="min-w-[31px] border border-white p-1"
                      >
                        <div>{date.weekday}</div>
                        <div>{date.day}</div>
                      </th>
                    ))}

                  </tr>

                </thead>

                <tbody>

                  {habits.map((habit) => (
                    <tr
                      key={habit.id}
                      className="hover:bg-blue-50"
                    >

                      <td className="sticky left-0 z-10 border border-gray-300 bg-[#17436f] p-2 text-left text-white">

                        <div className="flex items-center justify-between gap-2">

                          <span className="flex min-w-0 items-center gap-2">

                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${getPriorityColor(
                                habit.priority
                              )}`}
                            />

                            <span className="truncate text-[11px] font-semibold">
                              {habit.name}
                            </span>

                          </span>

                          <span className="flex shrink-0 gap-1">

                            <button
                              title="Edit habit"
                              onClick={() => openEditModal(habit)}
                              className="text-blue-200 hover:text-white"
                            >
                              <Pencil size={11} />
                            </button>

                            <button
                              title="Delete habit"
                              onClick={() => deleteHabit(habit.id)}
                              className="text-red-300 hover:text-white"
                            >
                              <Trash2 size={11} />
                            </button>

                          </span>

                        </div>

                      </td>

                      {dates.map((date) => {
                        const checked = isDone(
                          habit.id,
                          date.day
                        );

                        return (
                          <td
                            key={date.day}
                            className="border border-gray-300 p-1"
                          >

                            <button
                              onClick={() =>
                                toggleHabit(habit.id, date.day)
                              }
                              aria-label={`${habit.name} on day ${date.day}`}
                              className={`mx-auto flex h-4 w-4 items-center justify-center rounded-sm border transition ${
                                checked
                                  ? "border-[#12365f] bg-[#12365f] text-white"
                                  : "border-gray-400 bg-white hover:border-blue-600"
                              }`}
                            >
                              {checked && <Check size={12} />}
                            </button>

                          </td>
                        );
                      })}

                    </tr>
                  ))}

                  {habits.length === 0 && (
                    <tr>
                      <td
                        colSpan={dates.length + 1}
                        className="p-8 text-gray-500"
                      >
                        No habits added yet.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

          {/* PERFORMANCE TABLE */}

          <div className="min-w-0 border border-gray-200">

            <h2 className="bg-[#125f56] p-2 text-center text-sm font-bold text-white">
              Habit Performance
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full text-center text-xs">

                <thead className="bg-[#245481] text-white">

                  <tr>
                    <th className="p-2 text-left">Habit</th>
                    <th className="p-2">Goal</th>
                    <th className="p-2">Done</th>
                    <th className="p-2">Left</th>
                    <th className="p-2">Progress</th>
                  </tr>

                </thead>

                <tbody>

                  {performance.map((habit) => (
                    <tr
                      key={habit.id}
                      className="border-b border-gray-200 hover:bg-blue-50"
                    >

                      <td className="max-w-[90px] truncate p-2 text-left font-medium">
                        {habit.name}
                      </td>

                      <td className="p-2">{habit.goal}</td>

                      <td className="p-2 font-semibold text-green-700">
                        {habit.done}
                      </td>

                      <td className="p-2">
                        {habit.left}
                      </td>

                      <td className="min-w-[105px] p-2">

                        <div className="flex items-center gap-2">

                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">

                            <div
                              className="h-full rounded-full bg-[#12365f] transition-all"
                              style={{
                                width: `${habit.progress}%`,
                              }}
                            />

                          </div>

                          <span className="w-8 text-right">
                            {habit.progress}%
                          </span>

                        </div>

                      </td>

                    </tr>
                  ))}

                  {habits.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="p-5 text-gray-500"
                      >
                        No habits available.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </section>

        {/* ================================= */}
        {/* BOTTOM ANALYTICS */}
        {/* ================================= */}

        <section className="grid grid-cols-1 gap-2 px-2 pb-3 lg:grid-cols-[185px_1fr_240px]">

          {/* WELLNESS LABELS */}

          <div className="flex flex-col justify-center gap-1 text-center text-xs font-bold">

            <div className="bg-[#12365f] p-3 text-white">
              Daily Mood
            </div>

            <div className="bg-[#12365f] p-3 text-white">
              Habits Completed
            </div>

          </div>

          {/* WELLNESS CHART */}

          <div className="min-w-0 border border-gray-200">

            <h2 className="bg-[#12365f] p-2 text-center text-sm font-bold text-white">
              Overall Wellness
            </h2>

            <div className="h-[125px] p-2">

              <ResponsiveContainer width="100%" height="100%">

                <LineChart
                  data={dailyData}
                  margin={{
                    top: 5,
                    right: 10,
                    left: -25,
                    bottom: 0,
                  }}
                >

                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 8 }}
                  />

                  <YAxis
                    domain={[0, 100]}
                    hide
                  />

                  <Tooltip content={<DailyTooltip />} />

                  <Line
                    type="monotone"
                    dataKey="progress"
                    stroke="#779a42"
                    strokeWidth={2}
                    dot={false}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

            <p className="pb-2 text-center text-[10px] text-gray-500">
              Monthly habit completion trend
            </p>

          </div>

          {/* TOP 10 HABITS */}

          <div className="border border-gray-200">

            <h2 className="bg-[#12365f] p-2 text-center text-sm font-bold text-white">
              TOP 10 HABITS
            </h2>

            <div className="space-y-2 p-3">

              {topHabits.map((habit, index) => (
                <div
                  key={habit.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >

                  <span className="flex min-w-0 gap-2">

                    <b className="text-gray-500">
                      {index + 1}.
                    </b>

                    <span className="truncate">
                      {habit.name}
                    </span>

                  </span>

                  <b className="shrink-0 text-[#12365f]">
                    {habit.progress}%
                  </b>

                </div>
              ))}

              {topHabits.length === 0 && (
                <p className="text-xs text-gray-500">
                  No habits available.
                </p>
              )}

            </div>

          </div>

        </section>

        {/* ================================= */}
        {/* FOOTER */}
        {/* ================================= */}

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t bg-gray-50 px-4 py-3 text-xs text-gray-500">

          <span>
            <Target size={14} className="mr-1 inline" />
            Habit Tracker Dashboard
          </span>

          <span>
            {months[month]} {year} · {habits.length} Active Habits
          </span>

        </footer>

      </div>

      {/* ================================= */}
      {/* ADD / EDIT HABIT MODAL */}
      {/* ================================= */}

      {showAddModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowAddModal(false)}
        >

          <div
            className="w-full max-w-[400px] overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between bg-[#12365f] p-4 text-white">

              <h2 className="font-bold">
                {editingHabit ? "Edit Habit" : "Add New Habit"}
              </h2>

              <button
                onClick={() => setShowAddModal(false)}
                className="hover:text-gray-300"
              >
                <X size={20} />
              </button>

            </div>

            {/* MODAL BODY */}

            <div className="space-y-4 p-5">

              <div>

                <label className="mb-1 block text-sm font-semibold">
                  Habit Name
                </label>

                <input
                  autoFocus
                  type="text"
                  value={newHabit}
                  onChange={(e) =>
                    setNewHabit(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addHabit();
                  }}
                  placeholder="Enter habit name..."
                  className="w-full rounded border border-gray-300 p-2 text-sm outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="mb-1 block text-sm font-semibold">
                  Priority
                </label>

                <select
                  value={newPriority}
                  onChange={(e) =>
                    setNewPriority(e.target.value)
                  }
                  className="w-full rounded border border-gray-300 p-2 text-sm outline-none focus:border-blue-600"
                >

                  <option value="High">
                    High Priority
                  </option>

                  <option value="Medium">
                    Medium Priority
                  </option>

                  <option value="Low">
                    Low Priority
                  </option>

                </select>

              </div>

              {/* MODAL BUTTONS */}

              <div className="flex justify-end gap-2 pt-2">

                <button
                  onClick={() => setShowAddModal(false)}
                  className="rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  onClick={addHabit}
                  disabled={!newHabit.trim()}
                  className="rounded bg-[#12365f] px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {editingHabit ? "Save Changes" : "Add Habit"}
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}
