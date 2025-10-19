import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bell, Plus, Trash2, Clock, Repeat } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockReminders = [
  { id: "1", title: "Team meeting", dueDate: Date.now() + 3600000, repeat: "none" },
  { id: "2", title: "Take vitamins", dueDate: Date.now() + 7200000, repeat: "daily" },
  { id: "3", title: "Weekly review", dueDate: Date.now() + 86400000, repeat: "weekly" },
  { id: "4", title: "Call client", dueDate: Date.now() + 10800000, repeat: "none" },
];

export default function Reminders() {
  const [reminders, setReminders] = useState(mockReminders);
  const [newReminder, setNewReminder] = useState("");

  const addReminder = () => {
    if (newReminder.trim()) {
      setReminders([...reminders, {
        id: Date.now().toString(),
        title: newReminder,
        dueDate: Date.now() + 3600000,
        repeat: "none"
      }]);
      setNewReminder("");
    }
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const formatTimeUntil = (timestamp: number) => {
    const diff = timestamp - Date.now();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `in ${days} day${days > 1 ? 's' : ''}`;
    }
    if (hours > 0) {
      return `in ${hours}h ${minutes}m`;
    }
    return `in ${minutes}m`;
  };

  const sortedReminders = [...reminders].sort((a, b) => a.dueDate - b.dueDate);

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reminders</h1>
        <p className="text-muted-foreground mt-1">
          Never miss an important task or event
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Reminder</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="What do you want to be reminded about?"
              value={newReminder}
              onChange={(e) => setNewReminder(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addReminder()}
              data-testid="input-new-reminder"
            />
            <Button onClick={addReminder} data-testid="button-add-reminder">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {sortedReminders.map(reminder => (
          <Card key={reminder.id}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">{reminder.title}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimeUntil(reminder.dueDate)}</span>
                  </div>
                  {reminder.repeat !== "none" && (
                    <Badge variant="outline" className="text-xs">
                      <Repeat className="w-3 h-3 mr-1" />
                      {reminder.repeat}
                    </Badge>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteReminder(reminder.id)}
                data-testid={`button-delete-reminder-${reminder.id}`}
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {reminders.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No reminders set</h3>
            <p className="text-sm text-muted-foreground">
              Create your first reminder to stay on track
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
