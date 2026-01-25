<template>
  <div class="item" :class="{ bought: item.bought }">
    <div class="left">
      <input type="checkbox" :checked="item.bought" @change="$emit('toggle', item.id)" />

      <div class="text">
        <RouterLink class="name" :to="`/groceries/${item.id}`">
          {{ item.name }}
        </RouterLink>
        <div class="meta">
          {{ item.qty }} {{ item.unit }} · {{ item.category }}
        </div>
      </div>

      <span class="badge" :class="{ ok: item.bought }">
        {{ item.bought ? "Bought" : "Remaining" }}
      </span>
    </div>

    <button class="danger" @click="$emit('remove', item.id)">Delete</button>
  </div>
</template>

<script>
export default {
  props: { item: { type: Object, required: true } },
  emits: ["toggle", "remove"],
};
</script>

<style scoped>
.item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px; border: 1px solid #ddd; border-radius: 12px; margin-top: 10px;
  background: #fff;
}
.left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.text { display: flex; flex-direction: column; }
.name { text-decoration: none; font-weight: 650; }
.meta { font-size: 13px; opacity: 0.75; margin-top: 2px; }

.badge { border: 1px solid #ddd; border-radius: 999px; padding: 4px 8px; font-size: 12px; background: #fafafa; }
.badge.ok { border-color: #b7d7b7; background: #f2fbf2; }

.bought .name { text-decoration: line-through; opacity: 0.65; }

.danger {
  border: 1px solid #ff6b6b; background: white; padding: 6px 10px; border-radius: 10px; cursor: pointer;
}
</style>