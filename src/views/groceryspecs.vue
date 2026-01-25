<template>
  <section v-if="item" class="card">
    <h1>Item details</h1>

    <p><b>Name:</b> {{ item.name }}</p>
    <p><b>Quantity:</b> {{ item.qty }} {{ item.unit }}</p>
    <p><b>Category:</b> {{ item.category }}</p>
    <p><b>Status:</b> {{ item.bought ? "Bought" : "Remaining" }}</p>

    <div class="actions">
      <button @click="toggle">{{ item.bought ? "Mark as remaining" : "Mark as bought" }}</button>
      <button class="danger" @click="remove">Delete</button>
      <RouterLink to="/groceries">Back</RouterLink>
    </div>
  </section>

  <section v-else class="card">
    <h1>Item not found</h1>
    <RouterLink to="/groceries">Back</RouterLink>
  </section>
</template>

<script>
import { useGroceriesStore } from "../stores/groceries";

export default {
  computed: {
    store() {
      return useGroceriesStore();
    },
    itemId() {
      return this.$route.params.id;
    },
    item() {
      return this.store.items.find((x) => x.id === this.itemId);
    },
  },
  methods: {
    toggle() {
      this.store.toggleBought(this.itemId);
    },
    remove() {
      this.store.removeItem(this.itemId);
      this.$router.push("/groceries");
    },
  },
  async mounted() {
    if (this.store.items.length === 0) {
      await this.store.fetchGroceries();
    }
  },
};
</script>

<style scoped>
.card { border: 1px solid #ddd; border-radius: 14px; padding: 14px; background: white; }
.actions { display: flex; gap: 10px; align-items: center; margin-top: 16px; flex-wrap: wrap; }
button { padding: 8px 12px; border-radius: 10px; border: 1px solid #ddd; cursor: pointer; }
.danger { border-color: #ff6b6b; }
</style>