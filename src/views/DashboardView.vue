<template>
  <section>
    <h1>{{ title }}</h1>
    <p>Welcome! You have {{ total }} tasks, {{ done }} done.</p>
    <p>Progress: {{ progress }}%</p>
  </section>
</template>

<script>
import { useTasksStore } from "../stores/tasks";

export default {
  data() {
    return { title: "Study Planner Dashboard" };
  },
  computed: {
    store() {
      return useTasksStore();
    },
    total() {
      return this.store.tasks.length;
    },
    done() {
      return this.store.completedCount;
    },
    progress() {
      if (this.total === 0) return 0;
      return Math.round((this.done / this.total) * 100);
    },
  },
  mounted() {
    // Ako već imamo tasks učitane, ne mora ponovno
    if (this.store.tasks.length === 0) {
      this.store.fetchTasks();
    }
  },
};
</script>