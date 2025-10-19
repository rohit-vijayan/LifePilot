import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Download, FileJson, FileSpreadsheet, Calendar } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Export() {
  const [format, setFormat] = useState("json");
  const [includeTasks, setIncludeTasks] = useState(true);
  const [includeTodos, setIncludeTodos] = useState(true);
  const [includeReminders, setIncludeReminders] = useState(true);
  const [includeJournals, setIncludeJournals] = useState(true);
  const [includeMemories, setIncludeMemories] = useState(true);

  const handleExport = () => {
    const selectedData = [];
    if (includeTasks) selectedData.push("Tasks");
    if (includeTodos) selectedData.push("To-Dos");
    if (includeReminders) selectedData.push("Reminders");
    if (includeJournals) selectedData.push("Journals");
    if (includeMemories) selectedData.push("Memories");

    if (selectedData.length === 0) {
      toast.error("Please select at least one data type to export");
      return;
    }

    toast.success(`Exporting ${selectedData.join(", ")} as ${format.toUpperCase()}`);
  };

  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Export Data</h1>
        <p className="text-muted-foreground mt-1">
          Download your personal data for backup or migration
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Format</CardTitle>
          <CardDescription>Choose how you want to export your data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card
              className={`cursor-pointer hover-elevate ${format === "json" ? "border-primary" : ""}`}
              onClick={() => setFormat("json")}
              data-testid="format-json"
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  format === "json" ? "bg-primary/10" : "bg-muted"
                }`}>
                  <FileJson className={`w-6 h-6 ${format === "json" ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <h3 className="font-semibold">JSON</h3>
                  <p className="text-xs text-muted-foreground">Structured data format</p>
                </div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer hover-elevate ${format === "csv" ? "border-primary" : ""}`}
              onClick={() => setFormat("csv")}
              data-testid="format-csv"
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  format === "csv" ? "bg-primary/10" : "bg-muted"
                }`}>
                  <FileSpreadsheet className={`w-6 h-6 ${format === "csv" ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <h3 className="font-semibold">CSV</h3>
                  <p className="text-xs text-muted-foreground">Spreadsheet compatible</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Select Data to Export</CardTitle>
          <CardDescription>Choose which types of data to include</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="tasks"
                checked={includeTasks}
                onCheckedChange={(checked) => setIncludeTasks(checked as boolean)}
                data-testid="checkbox-export-tasks"
              />
              <Label htmlFor="tasks" className="cursor-pointer">
                Daily Tasks
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="todos"
                checked={includeTodos}
                onCheckedChange={(checked) => setIncludeTodos(checked as boolean)}
                data-testid="checkbox-export-todos"
              />
              <Label htmlFor="todos" className="cursor-pointer">
                To-Do List
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="reminders"
                checked={includeReminders}
                onCheckedChange={(checked) => setIncludeReminders(checked as boolean)}
                data-testid="checkbox-export-reminders"
              />
              <Label htmlFor="reminders" className="cursor-pointer">
                Reminders
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="journals"
                checked={includeJournals}
                onCheckedChange={(checked) => setIncludeJournals(checked as boolean)}
                data-testid="checkbox-export-journals"
              />
              <Label htmlFor="journals" className="cursor-pointer">
                Journal Entries
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="memories"
                checked={includeMemories}
                onCheckedChange={(checked) => setIncludeMemories(checked as boolean)}
                data-testid="checkbox-export-memories"
              />
              <Label htmlFor="memories" className="cursor-pointer">
                Memories
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Export Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Export Date</p>
                <p className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">Format</p>
              <p className="text-xs text-muted-foreground uppercase">{format}</p>
            </div>
          </div>

          <Button onClick={handleExport} className="w-full" size="lg" data-testid="button-export">
            <Download className="w-5 h-5 mr-2" />
            Export Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
