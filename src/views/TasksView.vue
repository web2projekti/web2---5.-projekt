<template>
  <section>
    <h1>Tasks</h1>

    <TaskForm @add="addTask" />

    <div class="filters">
      <input v-model="search" placeholder="Search..." />
      <label>
        <input type="checkbox" v-model="showOnlyOpen" />
        Show only open
      </label>
    </div>

    <p v-if="store.loading">Loading…</p>
    <p v-else-if="store.error">Error: {{ store.error }}</p>

    <p v-else class="meta">
      Total: {{ store.tasks.length }} |
      Done: {{ store.completedCount }} |
      Remaining: {{ store.remainingCount }}
    </p>

    <TaskItem
      v-for="t in filteredTasks"
      :key="t.id"
      :task="t"
      @toggle="toggleTask"
      @remove="removeTask"
    />

    <p v-if="!store.loading && !store.error && filteredTasks.length === 0">
      No tasks match your filter.
    </p>
  </section>
</template>

<script>
import { useTasksStore } from "../stores/tasks";
import TaskItem from "../components/TaskItem.vue";
import TaskForm from "../components/TaskForm.vue";

export default {
  components: { TaskItem, TaskForm },
  data() {
    return {
      search: "",
      showOnlyOpen: false,
    };
  },
  computed: {
    store() {
      return useTasksStore();
    },
    filteredTasks() {
      const q = this.search.trim().toLowerCase();
      return this.store.tasks.filter((t) => {
        const matchesText = t.title.toLowerCase().includes(q);
        const matchesOpen = this.showOnlyOpen ? !t.done : true;
        return matchesText && matchesOpen;
      });
    },
  },
  methods: {
    addTask(title) {
      this.store.addTask(title);
    },
    toggleTask(id) {
      this.store.toggleTask(id);
    },
    removeTask(id) {
      this.store.removeTask(id);
    },
  },
  mounted() {
    if (this.store.tasks.length === 0) {
      this.store.fetchTasks();
    }
  },
};
</script>

<style scoped>
.filters { display: flex; gap: 16px; align-items: center; margin: 12px 0; }
.filters input[type="text"], .filters input:not([type]) { padding: 8px; border: 1px solid #ddd; border-radius: 8px; }
.meta { margin: 10px 0; opacity: 0.8; }
</style>