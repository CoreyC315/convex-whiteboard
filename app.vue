<!-- <script setup lang="ts">
import { ref } from "vue";
import { api } from "../convex/_generated/api";
import { useConvexQuery, useConvexMutation } from "convex-vue"; // Import mutations

// --- Tasks (your existing code) ---
const { data: tasks } = useConvexQuery(api.tasks.get);

// --- Users (new code) ---
// 1. Get the list of users
const { data: users } = useConvexQuery(api.users.get);

// 2. Get the function to add a new user
const addUser = useConvexMutation(api.users.addUser);

// 3. Create refs to hold the form input
const newUserName = ref("");
const newUserEmail = ref("");

// 4. Create a function to handle the button click
function handleAddUser() {
  if (!newUserName.value || !newUserEmail.value) {
    alert("Please enter a name and email");
    return;
  }

  // Call the Convex mutation
  addUser.mutate({
    name: newUserName.value,
    email: newUserEmail.value,
  });

  // Clear the form
  newUserName.value = "";
  newUserEmail.value = "";
}
</script>

<template>
  <div>
    <h1>Tasks</h1>
    <ul>
      <li v-for="task in tasks" :key="task._id">
        <span>{{ task.text }}</span>
        <span> Is is completed: {{ task.isCompleted }}</span>
      </li>
    </ul>

    <hr />

    <h2>Users</h2>
    <ul>
      <li v-for="user in users" :key="user._id">
        <span>{{ user.name }} ({{ user.email }})</span>
      </li>
    </ul>

    <form @submit.prevent="handleAddUser">
      <h3>Add New User</h3>
      <div>
        <label>Name: </label>
        <input vImodel="newUserName" placeholder="User's name" />
      </div>
      <div>
        <label>Email: </label>
        <input v-model="newUserEmail" placeholder="User's email" type="email" />
      </div>
      <button type="submit">Add User</button>
    </form>
  </div>
</template> -->

<script setup lang="ts"></script>

<template>
  <div>
    <h1>My Whiteboard</h1>

    <ClientOnly>
      <WhiteboardCanvas />

      <template #fallback>
        <p>Loading whiteboard...</p>
      </template>
    </ClientOnly>
  </div>
</template>

<style>
/* Optional: center it on the page */
body {
  display: grid;
  place-items: center;
  min-height: 100vh;
}
</style>
