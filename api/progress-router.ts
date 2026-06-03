import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { learningProgress, topicMetadata } from "@db/schema";
import { eq, and } from "drizzle-orm";

export const progressRouter = createRouter({
  track: publicQuery
    .input(
      z.object({
        userId: z.number(),
        topic: z.string(),
        completedSteps: z.number(),
        totalSteps: z.number(),
        timeSpentSeconds: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db
        .select()
        .from(learningProgress)
        .where(
          and(
            eq(learningProgress.userId, input.userId),
            eq(learningProgress.topic, input.topic)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        await db
          .update(learningProgress)
          .set({
            completedSteps: input.completedSteps,
            totalSteps: input.totalSteps,
            timeSpentSeconds:
              (existing[0].timeSpentSeconds || 0) + (input.timeSpentSeconds || 0),
            lastAccessed: new Date(),
          })
          .where(eq(learningProgress.id, existing[0].id));
      } else {
        await db.insert(learningProgress).values({
          userId: input.userId,
          topic: input.topic,
          completedSteps: input.completedSteps,
          totalSteps: input.totalSteps,
          timeSpentSeconds: input.timeSpentSeconds || 0,
          lastAccessed: new Date(),
        });
      }

      return { success: true };
    }),

  getStats: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const progress = await db
        .select()
        .from(learningProgress)
        .where(eq(learningProgress.userId, input.userId));

      const totalTime = progress.reduce(
        (sum, p) => sum + (p.timeSpentSeconds || 0),
        0
      );
      const completedTopics = progress.filter(
        (p) => p.completedSteps >= p.totalSteps
      ).length;

      return {
        totalTimeSpent: totalTime,
        completedTopics,
        totalTopics: progress.length,
        details: progress,
      };
    }),

  getTopics: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(topicMetadata).orderBy(topicMetadata.sortOrder);
  }),

  seedTopics: publicQuery.mutation(async () => {
    const db = getDb();
    const existing = await db.select().from(topicMetadata).limit(1);
    if (existing.length > 0) return { seeded: false };

    const topics = [
      { topicKey: "array", title: "顺序表 (Array)", description: "用连续内存存储的线性表，支持随机访问", difficulty: "easy" as const, category: "线性结构", sortOrder: 1 },
      { topicKey: "linkedlist", title: "链表 (LinkedList)", description: "用指针链接的节点序列，插入删除效率高", difficulty: "medium" as const, category: "线性结构", sortOrder: 2 },
      { topicKey: "circular", title: "循环链表 (Circular)", description: "尾节点指向头节点，形成闭环的链表结构", difficulty: "medium" as const, category: "线性结构", sortOrder: 3 },
      { topicKey: "doubly", title: "双向链表 (Doubly)", description: "每个节点有前驱和后继两个指针的链表", difficulty: "medium" as const, category: "线性结构", sortOrder: 4 },
      { topicKey: "stack", title: "栈 (Stack)", description: "后进先出的线性结构，只允许在栈顶进行插入和删除", difficulty: "easy" as const, category: "线性结构", sortOrder: 5 },
      { topicKey: "queue", title: "队列 (Queue)", description: "先进先出的线性结构，在队尾插入、队头删除", difficulty: "easy" as const, category: "线性结构", sortOrder: 6 },
      { topicKey: "recursion", title: "递归 (Recursion)", description: "函数调用自身的编程技巧，分而治之的思想", difficulty: "hard" as const, category: "算法思想", sortOrder: 7 },
    ];

    await db.insert(topicMetadata).values(topics);
    return { seeded: true };
  }),
});
