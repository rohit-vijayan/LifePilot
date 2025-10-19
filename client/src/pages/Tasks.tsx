import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const mockTasks = [
  { id: "1", title: "Morning meditation", completed: true, category: "Health" },
  { id: "2", title: "Check emails", completed: true, category: "Work" },
  { id: "3", title: "Team standup meeting", completed: false, category: "Work" },
  { id: "4", title: "Workout session", completed: false, category: "Health" },
  { id: "5", title: "Read for 30 minutes", completed: false, category: "Personal" },
  { id: "6", title: "Plan tomorrow", completed: false, category: "Personal" },
];

export default function Tasks() {
  const [tasks, setTasks] = useState(mockTasks);
  const [newTask, setNewTask] = useState("");

  const completedCount = tasks.filter(t => t.completed).length;
  const completionRate = Math.round((completedCount / tasks.length) * 100);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now().toString(),
        title: newTask,
        completed: false,
        category: "Personal"
      }]);
      setNewTask("");
    }
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Daily Tasks</h1>
        <p className="text-muted-foreground mt-1">
          Manage your recurring daily activities
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Today's Progress</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{completedCount} of {tasks.length} completed</span>
            <Badge variant="secondary">{completionRate}%</Badge>
          </div>
          <Progress value={completionRate} className="h-2" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Add New Task</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter task title..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              data-testid="input-new-task"
            />
            <Button onClick={addTask} data-testid="button-add-task">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {tasks.map(task => (
          <Card key={task.id} className={task.completed ? "opacity-60" : ""}>
            <CardContent className="flex items-center gap-4 p-4">
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => toggleTask(task.id)}
                data-testid={`checkbox-task-${task.id}`}
              />
              <div className="flex-1 min-w-0">
                <p className={`font-medium ${task.completed ? 'line-through' : ''}`}>
                  {task.title}
                </p>
                <Badge variant="outline" className="mt-1 text-xs">
                  {task.category}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteTask(task.id)}
                data-testid={`button-delete-task-${task.id}`}
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {tasks.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No tasks yet</h3>
            <p className="text-sm text-muted-foreground">
              Add your first daily task to get started
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
