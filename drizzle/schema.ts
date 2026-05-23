import { mysqlTable, varchar, text, timestamp, int, json, longtext } from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const users = mysqlTable("users", {
  id: varchar("id", { length: 255 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
});

export const assignments = mysqlTable("assignments", {
  id: varchar("id", { length: 255 }).primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  dueDate: timestamp("due_date"),
  questionTypes: json("question_types").notNull(),
  totalQuestions: int("total_questions").notNull(),
  totalMarks: int("total_marks").notNull(),
  status: varchar("status", { length: 50 }).default("pending"), // pending, processing, complete, failed
  jobId: varchar("job_id", { length: 255 }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
});

export const questions = mysqlTable("questions", {
  id: varchar("id", { length: 255 }).primaryKey(),
  assignmentId: varchar("assignment_id", { length: 255 }).notNull(),
  sectionLabel: varchar("section_label", { length: 10 }),
  questionText: text("question_text").notNull(),
  questionType: varchar("question_type", { length: 100 }),
  marks: int("marks"),
  difficulty: varchar("difficulty", { length: 50 }),
  options: json("options"),
  correctAnswer: text("correct_answer"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
});

export const questionPapers = mysqlTable("question_papers", {
  id: varchar("id", { length: 255 }).primaryKey(),
  assignmentId: varchar("assignment_id", { length: 255 }).notNull(),
  pdfUrl: varchar("pdf_url", { length: 1024 }),
  content: longtext("content"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
});
