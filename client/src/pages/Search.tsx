import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, CheckSquare, ListTodo, BookOpen, Heart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const searchResults = {
  tasks: [
    { id: "1", title: "Morning meditation", category: "Health", type: "task" },
    { id: "2", title: "Check emails", category: "Work", type: "task" },
  ],
  todos: [
    { id: "1", title: "Finish project proposal", priority: "high", type: "todo" },
    { id: "2", title: "Buy groceries", priority: "medium", type: "todo" },
  ],
  journals: [
    { id: "1", title: "Amazing day at work", mood: "great", type: "journal" },
    { id: "2", title: "Relaxing weekend", mood: "good", type: "journal" },
  ],
  memories: [
    { id: "1", title: "Summer Vacation 2024", tags: ["Travel"], type: "memory" },
    { id: "2", title: "Graduation Day", tags: ["Achievement"], type: "memory" },
  ],
};

export default function Search() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const getTotalResults = () => {
    return Object.values(searchResults).reduce((sum, arr) => sum + arr.length, 0);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Search</h1>
        <p className="text-muted-foreground mt-1">
          Find anything across your tasks, journals, and memories
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for tasks, journals, memories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-12 text-base"
              data-testid="input-search"
            />
          </div>
        </CardContent>
      </Card>

      {query && (
        <div className="text-sm text-muted-foreground">
          Found {getTotalResults()} results for "{query}"
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" data-testid="tab-search-all">All</TabsTrigger>
          <TabsTrigger value="tasks" data-testid="tab-search-tasks">Tasks</TabsTrigger>
          <TabsTrigger value="todos" data-testid="tab-search-todos">To-Dos</TabsTrigger>
          <TabsTrigger value="journals" data-testid="tab-search-journals">Journals</TabsTrigger>
          <TabsTrigger value="memories" data-testid="tab-search-memories">Memories</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {searchResults.tasks.map(item => (
            <Card key={`task-${item.id}`} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CheckSquare className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">Task</Badge>
                    <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {searchResults.todos.map(item => (
            <Card key={`todo-${item.id}`} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center">
                  <ListTodo className="w-5 h-5 text-chart-2" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">To-Do</Badge>
                    <Badge variant="secondary" className="text-xs">{item.priority}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {searchResults.journals.map(item => (
            <Card key={`journal-${item.id}`} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-chart-3" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">Journal</Badge>
                    <Badge variant="secondary" className="text-xs">{item.mood}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {searchResults.memories.map(item => (
            <Card key={`memory-${item.id}`} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-chart-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">Memory</Badge>
                    {item.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4 mt-6">
          {searchResults.tasks.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <CheckSquare className="w-12 h-12 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">No tasks found</p>
              </CardContent>
            </Card>
          ) : (
            searchResults.tasks.map(item => (
              <Card key={item.id} className="hover-elevate cursor-pointer">
                <CardContent className="flex items-center gap-4 p-4">
                  <CheckSquare className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <Badge variant="secondary" className="text-xs mt-1">{item.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="todos" className="space-y-4 mt-6">
          {searchResults.todos.map(item => (
            <Card key={item.id} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <ListTodo className="w-5 h-5 text-chart-2" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <Badge variant="secondary" className="text-xs mt-1">{item.priority}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="journals" className="space-y-4 mt-6">
          {searchResults.journals.map(item => (
            <Card key={item.id} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <BookOpen className="w-5 h-5 text-chart-3" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <Badge variant="secondary" className="text-xs mt-1">{item.mood}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="memories" className="space-y-4 mt-6">
          {searchResults.memories.map(item => (
            <Card key={item.id} className="hover-elevate cursor-pointer">
              <CardContent className="flex items-center gap-4 p-4">
                <Heart className="w-5 h-5 text-chart-4" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <div className="flex gap-1 mt-1">
                    {item.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
