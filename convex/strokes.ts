import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Function to get all strokes from the database
export const get = query({
  handler: async (ctx) => {
    // return all documents from the "strokes" table
    return await ctx.db.query("strokes").collect();
  },
});

// Function to add a new stroke to the database
export const add = mutation({
  // Define the args it expects
  args: {
    points: v.array(
      v.object({
        x: v.number(),
        y: v.number(),
      })
    ),
  },
  // The handler is a function that runs on the server
  handler: async (ctx, args) => {
    // Insert the new stroke (which is an object {points: [...]}) into the "strokes" table
    await ctx.db.insert("strokes", { points: args.points });
  },
});

export const clear = mutation({
  // This mutation takes no arguments
  args: {},
  handler: async (ctx) => {
    // 1. Get all documents from the "strokes" table
    const allStrokes = await ctx.db.query("strokes").collect();

    // 2. Create an array of delete promises
    // (This is much faster than deleting them one by one)
    const deletePromises = allStrokes.map((stroke) =>
      ctx.db.delete(stroke._id)
    );

    // 3. Run all delete operations in parallel
    await Promise.all(deletePromises);

    console.log(`Cleared ${allStrokes.length} strokes from the database.`);
  },
});
