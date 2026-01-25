<template>
  <section class="card">
    <h1>{{ title }}</h1>
    <p>You have {{ total }} items, {{ bought }} bought.</p>
    <p>Progress: {{ progress }}%</p>
  </section>
</template>

<script>
import { useGroceriesStore } from "../stores/groceries";

export default {
  data() {
    return { title: "Grocery Dashboard" };
  },
  computed: {
    store() {
      return useGroceriesStore();
    },
    total() {
      return this.store.items.length;
    },
    bought() {
      return this.store.boughtCount;
    },
    progress() {
      if (this.total === 0) return 0;
      return Math.round((this.bought / this.total) * 100);
    },
  },
  mounted() {
    if (this.store.items.length === 0) this.store.fetchGroceries();
  },
};
</script>

<style scoped>
.card { border: 1px solid #ddd; border-radius: 14px; padding: 14px; background: white; }
</style>