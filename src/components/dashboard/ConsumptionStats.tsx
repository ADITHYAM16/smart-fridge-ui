import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const weeklyData = [
  { day: "Mon", consumed: 8, added: 12 },
  { day: "Tue", consumed: 6, added: 3 },
  { day: "Wed", consumed: 10, added: 0 },
  { day: "Thu", consumed: 4, added: 8 },
  { day: "Fri", consumed: 12, added: 5 },
  { day: "Sat", consumed: 15, added: 20 },
  { day: "Sun", consumed: 9, added: 2 },
];

const categoryData = [
  { name: "Dairy", value: 35, color: "hsl(187, 85%, 53%)" },
  { name: "Meat", value: 25, color: "hsl(199, 89%, 48%)" },
  { name: "Vegetables", value: 20, color: "hsl(142, 71%, 45%)" },
  { name: "Fruits", value: 12, color: "hsl(38, 92%, 50%)" },
  { name: "Other", value: 8, color: "hsl(215, 20%, 55%)" },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 text-sm border border-border/50">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((entry: { color: string; name: string; value: number }, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-xs">
            {entry.name}: {entry.value} items
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ConsumptionStats = () => {
  const totalConsumed = weeklyData.reduce((sum, d) => sum + d.consumed, 0);
  const totalAdded = weeklyData.reduce((sum, d) => sum + d.added, 0);
  const netChange = totalAdded - totalConsumed;

  return (
    <div className="glass-card p-6 slide-up" style={{ animationDelay: "0.3s" }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-display font-semibold">Consumption Stats</h2>
        </div>
        <select className="bg-secondary/50 border border-border/50 rounded-lg px-3 py-1 text-sm text-foreground">
          <option>This Week</option>
          <option>This Month</option>
          <option>Last 3 Months</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-3 rounded-lg bg-secondary/30 border-2 border-blue-900 text-center">
          <p className="text-2xl font-display font-bold text-primary">{totalConsumed}</p>
          <p className="text-xs text-muted-foreground">Items Consumed</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border-2 border-blue-900 text-center">
          <p className="text-2xl font-display font-bold text-success">{totalAdded}</p>
          <p className="text-xs text-muted-foreground">Items Added</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 border-2 border-blue-900 text-center">
          <div className="flex items-center justify-center gap-1">
            {netChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-success" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" />
            )}
            <p className={`text-2xl font-display font-bold ${netChange >= 0 ? "text-success" : "text-destructive"}`}>
              {netChange > 0 ? "+" : ""}{netChange}
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Net Change</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Weekly Activity</h3>
          <div className="h-[180px] border-2 border-blue-900 rounded-lg p-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="consumedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(187, 85%, 53%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(187, 85%, 53%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="addedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="consumed"
                  stroke="hsl(187, 85%, 53%)"
                  fill="url(#consumedGradient)"
                  strokeWidth={2}
                  name="Consumed"
                />
                <Area
                  type="monotone"
                  dataKey="added"
                  stroke="hsl(142, 71%, 45%)"
                  fill="url(#addedGradient)"
                  strokeWidth={2}
                  name="Added"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">By Category</h3>
          <div className="flex items-center gap-4 border-2 border-blue-900 rounded-lg p-4">
            <div className="h-[150px] w-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-2">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2 text-sm border border-blue-900 rounded px-2 py-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-muted-foreground">{cat.name}</span>
                  <span className="font-medium">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsumptionStats;
