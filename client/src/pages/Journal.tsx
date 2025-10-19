import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, BookOpen, Calendar as CalendarIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const moodEmojis = {
  terrible: "😢",
  bad: "😕",
  okay: "😐",
  good: "😊",
  great: "🤩"
};

const mockEntries = [
  {
    id: "1",
    date: Date.now() - 86400000,
    mood: "great",
    title: "Amazing day at work",
    content: "Had a breakthrough on the project today. The team was incredibly supportive and we made great progress. Feeling accomplished!",
    tags: ["Work", "Achievement"]
  },
  {
    id: "2",
    date: Date.now() - 172800000,
    mood: "good",
    title: "Relaxing weekend",
    content: "Spent quality time with family. Went for a hike in the morning and had a nice dinner together.",
    tags: ["Family", "Outdoors"]
  },
  {
    id: "3",
    date: Date.now() - 259200000,
    mood: "okay",
    title: "Busy day",
    content: "Had a lot on my plate today. Managed to get through everything but feeling a bit overwhelmed.",
    tags: ["Work", "Stress"]
  },
];

export default function Journal() {
  const [entries, setEntries] = useState(mockEntries);
  const [newEntry, setNewEntry] = useState("");
  const [selectedMood, setSelectedMood] = useState<keyof typeof moodEmojis>("good");
  const [view, setView] = useState("list");

  const addEntry = () => {
    if (newEntry.trim()) {
      setEntries([{
        id: Date.now().toString(),
        date: Date.now(),
        mood: selectedMood,
        title: "New entry",
        content: newEntry,
        tags: ["Personal"]
      }, ...entries]);
      setNewEntry("");
      setSelectedMood("good");
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Journal</h1>
        <p className="text-muted-foreground mt-1">
          Reflect on your day and track your mood
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Journal Entry</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">How are you feeling?</label>
            <div className="flex gap-2">
              {Object.entries(moodEmojis).map(([mood, emoji]) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood as keyof typeof moodEmojis)}
                  className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center text-2xl transition-all hover-elevate ${
                    selectedMood === mood ? 'border-primary bg-primary/10' : 'border-border'
                  }`}
                  data-testid={`mood-${mood}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Textarea
              placeholder="Write about your day..."
              value={newEntry}
              onChange={(e) => setNewEntry(e.target.value)}
              className="min-h-[150px]"
              data-testid="input-journal-content"
            />
          </div>
          <Button onClick={addEntry} data-testid="button-save-entry">
            <Plus className="w-4 h-4 mr-2" />
            Save Entry
          </Button>
        </CardContent>
      </Card>

      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="list" data-testid="tab-list-view">List View</TabsTrigger>
          <TabsTrigger value="calendar" data-testid="tab-calendar-view">Calendar View</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4 mt-6">
          {entries.map(entry => (
            <Card key={entry.id}>
              <CardContent className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{moodEmojis[entry.mood as keyof typeof moodEmojis]}</div>
                    <div>
                      <h3 className="font-semibold">{entry.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <CalendarIcon className="w-3 h-3" />
                        <span>
                          {new Date(entry.date).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed">{entry.content}</p>
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="calendar" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 28 }, (_, i) => {
                  const dayEntry = entries.find(e => {
                    const entryDay = new Date(e.date).getDate();
                    return entryDay === (i + 1);
                  });
                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded-lg border-2 flex items-center justify-center text-sm ${
                        dayEntry ? 'border-primary bg-primary/10' : 'border-border'
                      }`}
                    >
                      {dayEntry && (
                        <div className="text-2xl">
                          {moodEmojis[dayEntry.mood as keyof typeof moodEmojis]}
                        </div>
                      )}
                      {!dayEntry && (
                        <span className="text-muted-foreground">{i + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {entries.length === 0 && view === "list" && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No journal entries yet</h3>
            <p className="text-sm text-muted-foreground">
              Start writing to track your thoughts and mood
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
