<template>
  <form class="form" @submit.prevent="submit">
    <input v-model="name" placeholder="Item name..." />
    <input v-model.number="qty" type="number" min="1" />
    <select v-model="unit">
      <option value="pcs">pcs</option>
      <option value="kg">kg</option>
      <option value="L">L</option>
    </select>
    <select v-model="category">
      <option>Dairy</option>
      <option>Fruit & Veg</option>
      <option>Pantry</option>
      <option>Bakery</option>
      <option>Other</option>
    </select>
    <button>Add</button>
  </form>
</template>

<script>
export default {
  emits: ["add"],
  data() {
    return { name: "", qty: 1, unit: "pcs", category: "Other" };
  },
  methods: {
    submit() {
      const n = this.name.trim();
      if (!n) return;

      this.$emit("add", {
        name: n,
        qty: this.qty,
        unit: this.unit,
        category: this.category,
      });

      this.name = "";
      this.qty = 1;
      this.unit = "pcs";
      this.category = "Other";
    },
  },
};
</script>

<style scoped>
.form { display: flex; gap: 10px; margin: 6px 0 12px; flex-wrap: wrap; }
input, select {
  padding: 8px 10px; border-radius: 10px; border: 1px solid #ddd;
}
input[type="number"] { width: 90px; }
button { padding: 8px 12px; border-radius: 10px; border: 1px solid #ddd; cursor: pointer; }
</style>