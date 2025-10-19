import { z } from "zod";

// Task Types (Daily recurring tasks)
export const taskSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().min(1, "Title is required"),
  completed: z.boolean().default(false),
  category: z.string().optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const insertTaskSchema = taskSchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Task = z.infer<typeof taskSchema>;
export type InsertTask = z.infer<typeof insertTaskSchema>;

// To-Do Types (One-time tasks with due dates)
export const priorityEnum = z.enum(["low", "medium", "high"]);

export const todoSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  priority: priorityEnum.default("medium"),
  dueDate: z.number().optional(),
  tags: z.array(z.string()).default([]),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const insertTodoSchema = todoSchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Todo = z.infer<typeof todoSchema>;
export type InsertTodo = z.infer<typeof insertTodoSchema>;
export type Priority = z.infer<typeof priorityEnum>;

// Reminder Types
export const repeatEnum = z.enum(["none", "daily", "weekly"]);

export const reminderSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.number(),
  repeat: repeatEnum.default("none"),
  notified: z.boolean().default(false),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const insertReminderSchema = reminderSchema.omit({ id: true, createdAt: true, updatedAt: true, notified: true });

export type Reminder = z.infer<typeof reminderSchema>;
export type InsertReminder = z.infer<typeof insertReminderSchema>;
export type Repeat = z.infer<typeof repeatEnum>;

// Journal Types
export const moodEnum = z.enum(["terrible", "bad", "okay", "good", "great"]);

export const journalSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  mood: moodEnum,
  tags: z.array(z.string()).default([]),
  date: z.number(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const insertJournalSchema = journalSchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Journal = z.infer<typeof journalSchema>;
export type InsertJournal = z.infer<typeof insertJournalSchema>;
export type Mood = z.infer<typeof moodEnum>;

// Memory Types
export const memorySchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  date: z.number(),
  photoUrl: z.string().optional(),
  tags: z.array(z.string()).default([]),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const insertMemorySchema = memorySchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Memory = z.infer<typeof memorySchema>;
export type InsertMemory = z.infer<typeof insertMemorySchema>;

// User Types (for authentication)
export const userSchema = z.object({
  uid: z.string(),
  email: z.string().email(),
  displayName: z.string().optional(),
  photoURL: z.string().optional(),
});

export type User = z.infer<typeof userSchema>;

// Export data types
export interface ExportData {
  tasks: Task[];
  todos: Todo[];
  reminders: Reminder[];
  journals: Journal[];
  memories: Memory[];
  exportedAt: number;
}
