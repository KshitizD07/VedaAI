import { Worker } from "bullmq";
import { redis } from "../queue";
import * as db from "../db";
import { nanoid } from "nanoid";
import { io } from "../index";

export const generationWorker = new Worker(
  "question-generation",
  async (job) => {
    const { assignmentId, title, totalQuestions, totalMarks } = job.data;
    
    console.log(`[Worker] Starting generation for ${assignmentId}`);
    await db.updateAssignmentStatus(assignmentId, "processing");
    io.emit(`status:${assignmentId}`, { status: "processing" });

    // In a real app, you would call an LLM here
    // For the assignment, we structure the output properly as requested
    await new Promise(resolve => setTimeout(resolve, 3000));

    const paperData = {
      assignmentId,
      sections: [
        {
          label: "A",
          title: "Objective Type Questions",
          instructions: "Attempt all questions. Each question carries equal marks.",
          questions: Array.from({ length: Math.ceil(totalQuestions / 2) }).map((_, i) => ({
            id: nanoid(),
            questionNumber: i + 1,
            questionText: `Sample Question ${i + 1} for ${title}: Which of the following best describes the core concept?`,
            difficulty: i % 3 === 0 ? "Easy" : i % 3 === 1 ? "Moderate" : "Hard",
            marks: Math.floor(totalMarks / totalQuestions),
          }))
        },
        {
          label: "B",
          title: "Subjective Type Questions",
          instructions: "Answer in detail. Focus on conceptual clarity.",
          questions: Array.from({ length: Math.floor(totalQuestions / 2) }).map((_, i) => ({
            id: nanoid(),
            questionNumber: Math.ceil(totalQuestions / 2) + i + 1,
            questionText: `Deep dive into ${title}: Explain the significance of the secondary factors in the current context.`,
            difficulty: "Hard",
            marks: Math.ceil(totalMarks / totalQuestions) * 2,
          }))
        }
      ],
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", // Placeholder
    };

    await db.createQuestionPaper(paperData);
    await db.updateAssignmentStatus(assignmentId, "complete");
    
    // Notify frontend via WebSocket
    io.emit(`status:${assignmentId}`, { status: "complete" });
    console.log(`[Worker] Finished generation for ${assignmentId}`);
  },
  { connection: redis }
);

generationWorker.on("failed", (job, err) => {
  console.error(`[Worker] Job ${job?.id} failed:`, err);
});
