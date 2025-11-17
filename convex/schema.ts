import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    text: v.string(),
    isCompleted: v.boolean(),
  }),

  users: defineTable({
    name: v.string(),
    email: v.string(),
  }),

  strokes: defineTable({
    // We will store the array of points in a field called "points"
    points: v.array(
      v.object({
        x: v.number(),
        y: v.number(),
      })
    ),
  }),
});
