import { router, publicProcedure, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { generationQueue } from "./queue";
import { nanoid } from "nanoid";

export const appRouter = router({
  assignments: router({
    list: publicProcedure.query(async ({ ctx }) => {
      const userId = ctx.user?._id || "guest-user";
      return await db.getAssignments(userId);
    }),
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        questionTypes: z.array(z.string()),
        totalQuestions: z.number().int().positive(),
        totalMarks: z.number().int().positive(),
        dueDate: z.coerce.date().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const assignmentId = nanoid();
        const userId = ctx.user?._id || "guest-user";

        await db.createAssignment({
          id: assignmentId,
          userId,
          title: input.title,
          questionTypes: input.questionTypes,
          totalQuestions: input.totalQuestions,
          totalMarks: input.totalMarks,
          dueDate: input.dueDate,
          status: "pending",
        });

        const job = await generationQueue.add("generate", {
          assignmentId,
          userId,
          ...input
        });

        await db.updateAssignmentStatus(assignmentId, "pending", job.id);

        return { success: true, assignmentId, jobId: job.id };
      }),
    getById: publicProcedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return await db.getAssignmentById(input.id);
      }),
  }),
  analytics: router({
    getStats: publicProcedure.query(async ({ ctx }) => {
      const userId = ctx.user?._id || "guest-user";
      const assignments = await db.getAssignments(userId);
      
      return {
        totalAssignments: assignments.length,
        completedAssignments: assignments.filter(a => a.status === "complete").length,
        processingAssignments: assignments.filter(a => a.status === "processing").length,
        totalQuestionsGenerated: assignments.reduce((acc, a) => acc + (a.totalQuestions || 0), 0),
        totalMarks: assignments.reduce((acc, a) => acc + (a.totalMarks || 0), 0),
      };
    }),
  }),
  questionPapers: router({
    getByAssignmentId: publicProcedure
      .input(z.object({ assignmentId: z.string() }))
      .query(async ({ input }) => {
        return await db.getQuestionPaperByAssignmentId(input.assignmentId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
