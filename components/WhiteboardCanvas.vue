<script setup lang="ts">
// --- NEW: Import Convex tools ---
import { ref, onMounted, watchEffect } from "vue";
import { api } from "../convex/_generated/api"; // Make sure this path is correct!
import { useConvexQuery, useConvexMutation } from "convex-vue";

// --- STATE (Types are the same) ---
type Point = { x: number; y: number };
type Stroke = Point[];
let currentStroke: Stroke = []; // Our temporary "scratchpad" is unchanged

// --- NEW: Get LIVE data from Convex ---
// We replace our local 'lines' ref with a live query.
// 'lines' is now a ref to the *live database results*.
// It will be `undefined` while loading, then update automatically.
const { data: lines } = useConvexQuery(api.strokes.get, {});

// --- NEW: Get the 'add' mutation function ---
const addStroke = useConvexMutation(api.strokes.add);

// --- CANVAS REFS (Unchanged) ---
const canvas = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
const isDrawing = ref(false);

// --- ON MOUNT (Unchanged) ---
onMounted(() => {
  if (canvas.value) {
    ctx = canvas.value.getContext("2d");
  }
});

// --- THE REDRAW ENGINE (Slightly Updated) ---
watchEffect(() => {
  // --- UPDATED: Add a check for 'lines.value' ---
  // We wait until ctx is ready AND lines have loaded from Convex
  if (!ctx || !canvas.value || !lines.value)
    if (!ctx || !canvas.value || !lines.value) {
      // --- ADD THIS LOG ---
      console.log("Redraw skipped:", {
        "ctx?": !!ctx,
        "canvas?": !!canvas.value,
        "lines?": lines.value, // This will show us if lines are undefined or just empty
      });
      return;
    }

  console.log("Redrawing all 'final' lines from Convex...");

  // 1. Clear the *entire* canvas
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);

  // Set drawing styles
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";

  // 2. Loop through every "stroke document" from Convex
  // --- UPDATED: 'lines.value' is now an array of documents ---
  for (const strokeDoc of lines.value) {
    const stroke = strokeDoc.points;

    // Get the first point from the array
    const startPoint = stroke[0];

    // If there is no start point, skip this entire stroke
    if (!startPoint) {
      continue;
    }

    // Now TypeScript knows startPoint is a valid {x, y} object
    ctx.beginPath();
    ctx.moveTo(startPoint.x, startPoint.y);

    // Loop through the rest of the points
    for (let i = 1; i < stroke.length; i++) {
      // Get the point for this index
      const point = stroke[i];

      // If this point is valid, draw to it
      if (point) {
        ctx.lineTo(point.x, point.y);
      }
    }
    ctx.stroke();
  }
});

// --- MOUSE FUNCTIONS (startDrawing & draw are Unchanged) ---

function startDrawing(event: MouseEvent) {
  if (!ctx) return;
  isDrawing.value = true;
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
  currentStroke = [{ x: event.offsetX, y: event.offsetY }];
}

function draw(event: MouseEvent) {
  if (!isDrawing.value || !ctx) return;
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.stroke();
  currentStroke.push({ x: event.offsetX, y: event.offsetY });
}

// --- stopDrawing (UPDATED) ---
function stopDrawing() {
  if (!isDrawing.value) return;
  isDrawing.value = false;

  if (currentStroke.length > 1) {
    console.log("Sending line to Convex:", currentStroke);

    // --- REPLACED ---
    // We no longer push to a local array.
    // lines.value.push(currentStroke);

    // --- NEW ---
    // We call the mutation to send the line to the Convex backend.
    addStroke.mutate({ points: currentStroke });
  }

  // Clear the temporary array (unchanged)
  currentStroke = [];
}
</script>

<template>
  <canvas
    ref="canvas"
    width="800"
    height="600"
    style="border: 1px solid #000; cursor: crosshair"
    @mousedown="startDrawing"
    @mousemove="draw"
    @mouseup="stopDrawing"
    @mouseleave="stopDrawing"
  >
    Your browser does not support the canvas element.
  </canvas>
</template>
