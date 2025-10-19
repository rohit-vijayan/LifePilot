import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, TrendingUp, TrendingDown, CheckCircle2, BookOpen, Heart, Target, Flame } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Mock data
const generateMockData = (days: number) => {
  const data = [];
  const now = Date.now();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      tasks: Math.floor(Math.random() * 15) + 5,
      completed: Math.floor(Math.random() * 12) + 3,
      mood: Math.floor(Math.random() * 5) + 1,
    });
  }
  return data;
};

const moodData = [
  { name: 'Great', value: 35, color: 'hsl(var(--chart-3))' },
  { name: 'Good', value: 28, color: 'hsl(var(--chart-1))' },
  { name: 'Okay', value: 20, color: 'hsl(var(--chart-4))' },
  { name: 'Bad', value: 12, color: 'hsl(var(--chart-5))' },
  { name: 'Terrible', value: 5, color: 'hsl(var(--destructive))' },
];

const tagData = [
  { name: 'Work', value: 45, color: 'hsl(var(--chart-1))' },
  { name: 'Personal', value: 30, color: 'hsl(var(--chart-2))' },
  { name: 'Health', value: 15, color: 'hsl(var(--chart-3))' },
  { name: 'Learning', value: 10, color: 'hsl(var(--chart-4))' },
];

export default function Dashboard() {
  const [dateRange, setDateRange] = useState("30");
  const chartData = useMemo(() => generateMockData(parseInt(dateRange)), [dateRange]);

  const stats = useMemo(() => {
    const totalTasks = chartData.reduce((sum, day) => sum + day.tasks, 0);
    const completedTasks = chartData.reduce((sum, day) => sum + day.completed, 0);
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    const prevPeriodData = generateMockData(parseInt(dateRange));
    const prevCompleted = prevPeriodData.reduce((sum, day) => sum + day.completed, 0);
    const change = prevCompleted > 0 ? Math.round(((completedTasks - prevCompleted) / prevCompleted) * 100) : 0;

    return {
      totalTasks,
      completedTasks,
      completionRate,
      journalEntries: Math.floor(parseInt(dateRange) * 0.7),
      memories: Math.floor(parseInt(dateRange) * 0.3),
      change,
      journalStreak: 7,
      dailyGoal: 10,
      dailyProgress: 7,
    };
  }, [chartData, dateRange]);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Track your productivity and progress
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]" data-testid="select-date-range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 3 months</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-tasks-completed">{stats.completedTasks}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              {stats.change >= 0 ? (
                <>
                  <TrendingUp className="w-3 h-3 text-chart-3" />
                  <span className="text-chart-3">+{stats.change}%</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-3 h-3 text-destructive" />
                  <span className="text-destructive">{stats.change}%</span>
                </>
              )}
              <span>vs previous period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-completion-rate">{stats.completionRate}%</div>
            <Progress value={stats.completionRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Journal Entries</CardTitle>
            <BookOpen className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-journal-entries">{stats.journalEntries}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <Flame className="w-3 h-3 text-chart-4" />
              <span>{stats.journalStreak} day streak</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memories Saved</CardTitle>
            <Heart className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-memories-saved">{stats.memories}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Precious moments captured
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Goal Tracking Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Daily Task Goal</CardTitle>
            <CardDescription>Complete {stats.dailyGoal} tasks today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    className="text-muted stroke-current"
                    strokeWidth="10"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                  />
                  <circle
                    className="text-primary stroke-current"
                    strokeWidth="10"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray={`${(stats.dailyProgress / stats.dailyGoal) * 251.2}, 251.2`}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-2xl font-bold">{stats.dailyProgress}</span>
                  <span className="text-xs text-muted-foreground">of {stats.dailyGoal}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Badge variant="secondary">
                {Math.round((stats.dailyProgress / stats.dailyGoal) * 100)}% Complete
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Weekly Overview</CardTitle>
            <CardDescription>Your progress this week</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Tasks completed</span>
              <span className="font-semibold">42/50</span>
            </div>
            <Progress value={84} />
            <div className="flex items-center justify-between">
              <span className="text-sm">Journal entries</span>
              <span className="font-semibold">5/7</span>
            </div>
            <Progress value={71} />
            <div className="flex items-center justify-between">
              <span className="text-sm">Reminders set</span>
              <span className="font-semibold">12</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Achievements</CardTitle>
            <CardDescription>Recent milestones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
              <div className="w-10 h-10 rounded-full bg-chart-3/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-chart-3" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">7 Day Streak</p>
                <p className="text-xs text-muted-foreground">Journal daily</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">100 Tasks Done</p>
                <p className="text-xs text-muted-foreground">Productivity master</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Task Completion Trend</CardTitle>
            <CardDescription>Daily tasks completed over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="hsl(var(--primary))" strokeWidth={2} name="Completed" />
                <Line type="monotone" dataKey="tasks" stroke="hsl(var(--muted-foreground))" strokeWidth={2} name="Total" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mood Distribution</CardTitle>
            <CardDescription>Your emotional journey</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={moodData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {moodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Activity</CardTitle>
            <CardDescription>Tasks by day of week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.slice(-7)}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="completed" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Tags</CardTitle>
            <CardDescription>Most used categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tagData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {tagData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
