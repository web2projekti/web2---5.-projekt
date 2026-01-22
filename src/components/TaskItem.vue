<template>
  <div class="item" :class="{ done: task.done }">
    <div class="left">
      <input type="checkbox" :checked="task.done" @change="$emit('toggle', task.id)" />
      <RouterLink class="title" :to="`/tasks/${task.id}`">
        {{ task.title }}
      </RouterLink>
    </div>

    <button class="danger" @click="$emit('remove', task.id)">Delete</button>
  </div>
</template>

<script>
export default {
  props: {
    task: { type: Object, required: true },
  },
  emits: ["toggle", "remove"],
};
</script>

<style scoped>
.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-top: 10px;
}
.left { display: flex; align-items: center; gap: 10px; }
.title { text-decoration: none; }
.done .title { text-decoration: line-through; opacity: 0.65; }
.danger { border: 1px solid #ff6b6b; background: white; padding: 6px 10px; border-radius: 8px; cursor: pointer; }
</style>