import { defineStore } from "pinia";

export const useTasksStore = defineStore("tasks", {
  state: () => ({
    tasks: [],
    loading: false,
    error: null,
  }),

  getters: {
    completedCount: (s) => s.tasks.filter((t) => t.done).length,
    remainingCount: (s) => s.tasks.filter((t) => !t.done).length,
  },

  actions: {
    async fetchTasks() {
      this.loading = true;
      this.error = null;

      try {
        const res = await fetch("/mock/tasks.json");
        if (!res.ok) throw new Error("Failed to load tasks");
        this.tasks = await res.json();
      } catch (e) {
        this.error = String(e?.message ?? e);
      } finally {
        this.loading = false;
      }
    },

    addTask(title) {
      this.tasks.unshift({
        id: crypto.randomUUID(),
        title,
        done: false,
      });
    },

    toggleTask(id) {
      const t = this.tasks.find((x) => x.id === id);
      if (t) t.done = !t.done;
    },

    removeTask(id) {
      this.tasks = this.tasks.filter((x) => x.id !== id);
    },
  },
});