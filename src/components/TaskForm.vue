<template>
  <form class="form" @submit.prevent="submit">
    <input v-model="title" placeholder="New task..." />
    <button>Add</button>
  </form>
</template>

<script>
export default {
  emits: ["add"],
  data() {
    return { title: "" };
  },
  methods: {
    submit() {
      const t = this.title.trim();
      if (!t) return;
      this.$emit("add", t);
      this.title = "";
    },
  },
};
</script>

<style scoped>
.form { display: flex; gap: 10px; margin: 12px 0; }
input { flex: 1; padding: 8px; border-radius: 8px; border: 1px solid #ddd; }
button { padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; cursor: pointer; }
</style>