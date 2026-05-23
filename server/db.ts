import mongoose from "mongoose";

const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017/vedaai";

mongoose.connect(DATABASE_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const assignmentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  title: { type: String, required: true },
  questionTypes: [String],
  totalQuestions: Number,
  totalMarks: Number,
  dueDate: Date,
  status: { type: String, enum: ["pending", "processing", "complete", "failed"], default: "pending" },
  jobId: String,
  createdAt: { type: Date, default: Date.now },
});

const questionPaperSchema = new mongoose.Schema({
  assignmentId: { type: String, required: true, unique: true },
  sections: [{
    label: String,
    title: String,
    instructions: String,
    questions: [{
      id: String,
      questionNumber: Number,
      questionText: String,
      difficulty: String,
      marks: Number,
    }]
  }],
  pdfUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export const Assignment = mongoose.model("Assignment", assignmentSchema);
export const QuestionPaper = mongoose.model("QuestionPaper", questionPaperSchema);

// Helper functions for the app
export const createAssignment = async (data: any) => {
  return await Assignment.create(data);
};

export const getAssignments = async (userId: string) => {
  return await Assignment.find({ userId }).sort({ createdAt: -1 });
};

export const getAssignmentById = async (id: string) => {
  return await Assignment.findOne({ id });
};

export const updateAssignmentStatus = async (id: string, status: string, jobId?: string) => {
  return await Assignment.findOneAndUpdate({ id }, { status, jobId }, { new: true });
};

export const getQuestionPaperByAssignmentId = async (assignmentId: string) => {
  return await QuestionPaper.findOne({ assignmentId });
};

export const createQuestionPaper = async (data: any) => {
  return await QuestionPaper.create(data);
};
