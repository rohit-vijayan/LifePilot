import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Calendar as CalendarIcon, AlertCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const mockTodos = [
  { id: "1", title: "Finish project proposal", completed: false, priority: "high", dueDate: Date.now() + 86400000, tags: ["Work"] },
  { id: "2", title: "Buy groceries", completed: false, priority: "medium", dueDate: Date.now() + 172800000, tags: ["Personal"] },
  { id: "3", title: "Schedule dentist appointment", completed: true, priority: "low", dueDate: Date.now() - 86400000, tags: ["Health"] },
  { id: "4", title: "Review pull requests", completed: false, priority: "high", dueDate: Date.now() + 43200000, tags: ["Work"] },
  { id: "5", title: "Call mom", completed: false, priority: "medium", dueDate: Date.now() + 259200000, tags: ["Personal"] },
];

export default function Todos() {
  const [todos, setTodos] = useState(mockTodos);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all");

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, {
        id: Date.now().toString(),
        title: newTodo,
        completed: false,
        priority: "medium",
        dueDate: Date.now() + 86400000,
        tags: ["Personal"]
      }]);
      setNewTodo("");
    }
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  const isOverdue = (dueDate: number) => dueDate < Date.now();

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">To-Do List</h1>
        <p className="text-muted-foreground mt-1">
          Manage your tasks with priorities and due dates
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New To-Do</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter task title..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              data-testid="input-new-todo"
            />
            <Button onClick={addTodo} data-testid="button-add-todo">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
          <TabsTrigger value="active" data-testid="tab-active">Active</TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="space-y-3 mt-6">
          {filteredTodos.map(todo => (
            <Card key={todo.id} className={`${todo.completed ? "opacity-60" : ""} ${isOverdue(todo.dueDate) && !todo.completed ? "border-destructive" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => toggleTodo(todo.id)}
                    className="mt-1"
                    data-testid={`checkbox-todo-${todo.id}`}
                  />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`font-medium ${todo.completed ? 'line-through' : ''}`}>
                        {todo.title}
                      </p>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTodo(todo.id)}
                        className="shrink-0"
                        data-testid={`button-delete-todo-${todo.id}`}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={getPriorityColor(todo.priority)}>
                        {todo.priority}
                      </Badge>
                      <div className={`flex items-center gap-1 text-xs ${isOverdue(todo.dueDate) && !todo.completed ? 'text-destructive' : 'text-muted-foreground'}`}>
                        {isOverdue(todo.dueDate) && !todo.completed && <AlertCircle className="w-3 h-3" />}
                        <CalendarIcon className="w-3 h-3" />
                        <span>
                          {new Date(todo.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      {todo.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredTodos.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <CalendarIcon className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-1">No {filter} tasks</h3>
                <p className="text-sm text-muted-foreground">
                  {filter === "all" ? "Add your first to-do to get started" : `You have no ${filter} tasks`}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
