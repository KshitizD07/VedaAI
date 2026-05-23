export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface Assignment {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  dueDate: Date;
  questionTypes: string[];
  totalQuestions: number;
  totalMarks: number;
  status: "pending" | "processing" | "complete" | "failed";
  createdAt: Date;
}

export interface GenerationJobPayload {
  assignmentId: string;
  userId: string;
  title: string;
  questionTypes: string[];
  totalQuestions: number;
  totalMarks: number;
  additionalInstructions?: string;
}
