<template>
  <section v-if="task">
    <h1>Task details</h1>

    <p><b>Title:</b> {{ task.title }}</p>
    <p><b>Status:</b> {{ task.done ? "Done" : "Open" }}</p>

    <div class="actions">
      <button @click="toggle">{{ task.done ? "Mark as Open" : "Mark as Done" }}</button>
      <button class="danger" @click="remove">Delete</button>
      <RouterLink to="/tasks">Back to Tasks</RouterLink>
    </div>
  </section>

  <section v-else>
    <h1>Task not found</h1>
    <p>This task does not exist.</p>
    <RouterLink to="/tasks">Back to Tasks</RouterLink>
  </section>
</template>

<script>
import { useTasksStore } from "../stores/tasks";

export default {
  computed: {
    store() {
      return useTasksStore();
    },
    taskId() {
      return this.$route.params.id;
    },
    task() {
      return this.store.tasks.find((t) => t.id === this.taskId);
    },
  },
  methods: {
    toggle() {
      this.store.toggleTask(this.taskId);
    },
    remove() {
      this.store.removeTask(this.taskId);
      this.$router.push("/tasks");
    },
  },
  async mounted() {
    // Ako netko dođe direktno na /tasks/:id (bookmark), store može biti prazan
    if (this.store.tasks.length === 0) {
      await this.store.fetchTasks();
    }
  },
};
</script>

<style scoped>
.actions { display: flex; gap: 10px; align-items: center; margin-top: 16px; flex-wrap: wrap; }
button { padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; cursor: pointer; }
.danger { border-color: #ff6b6b; }
</style>