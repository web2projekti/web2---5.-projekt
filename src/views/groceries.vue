<template>
  <section class="page">
    <header class="hero">
      <div>
        <h1 class="h1">Grocery Desk</h1>
      </div>

      <div class="stats" v-if="!store.loading && !store.error">
        <div class="stat">
          <div class="k">Total</div>
          <div class="v">{{ store.items.length }}</div>
        </div>
        <div class="stat ok">
          <div class="k">Bought</div>
          <div class="v">{{ store.boughtCount }}</div>
        </div>
        <div class="stat warn">
          <div class="k">Remaining</div>
          <div class="v">{{ store.remainingCount }}</div>
        </div>
      </div>
    </header>

    <div class="grid">
      <!-- LEFT -->
      <section class="panel">
        <div class="pTitle">Add</div>
        <GroceryForm @add="addItem" />

        <div class="divider"></div>

        <div class="pTitle">Filter</div>
        <input v-model="search" class="input" placeholder="Search..." />

        <select v-model="category" class="select">
          <option v-for="c in store.categories" :key="c" :value="c">{{ c }}</option>
        </select>

        <label class="check">
          <input type="checkbox" v-model="showOnlyRemaining" />
          Only remaining
        </label>

        <button class="ghost" @click="clearFilters">Clear</button>

        <div class="divider"></div>

        <div class="pTitle">Progress</div>
        <div v-if="store.items.length === 0" class="muted">No items yet.</div>
        <div v-else class="prog">
          <div class="bar"><div class="fill" :style="{ width: progress + '%' }"></div></div>
          <div class="muted"><b>{{ progress }}%</b> bought</div>
        </div>
      </section>

      <!-- RIGHT -->
      <section class="panel big">
        <div class="listTop">
          <div class="pTitle">Items</div>
          <div class="pillRow" v-if="!store.loading && !store.error">
            <span class="pill">Category: <b>{{ category }}</b></span>
            <span class="pill">Mode: <b>{{ showOnlyRemaining ? "Remaining" : "All" }}</b></span>
          </div>
        </div>

        <p v-if="store.loading" class="muted">Loading…</p>
        <p v-else-if="store.error" class="error">Error: {{ store.error }}</p>

        <div v-else class="list">
          <div v-if="filteredItems.length === 0" class="empty">
            Nothing here. Try a different filter.
          </div>

          <GroceryItem
            v-for="i in filteredItems"
            :key="i.id"
            :item="i"
            @toggle="toggle"
            @remove="remove"
          />
        </div>
      </section>
    </div>
  </section>
</template>

<script>
import { useGroceriesStore } from "../stores/groceries";
import GroceryForm from "../components/GroceryForm.vue";
import GroceryItem from "../components/GroceryItem.vue";

export default {
  components: { GroceryForm, GroceryItem },
  data() {
    return {
      search: "",
      category: "All",
      showOnlyRemaining: false,
    };
  },
  computed: {
    store() {
      return useGroceriesStore();
    },
    filteredItems() {
      const q = this.search.trim().toLowerCase();
      return this.store.items.filter((i) => {
        const matchesText = i.name.toLowerCase().includes(q);
        const matchesCat = this.category === "All" ? true : i.category === this.category;
        const matchesRemaining = this.showOnlyRemaining ? !i.bought : true;
        return matchesText && matchesCat && matchesRemaining;
      });
    },
    progress() {
      const total = this.store.items.length;
      if (total === 0) return 0;
      return Math.round((this.store.boughtCount / total) * 100);
    },
  },
  methods: {
    addItem(payload) {
      this.store.addItem(payload);
    },
    toggle(id) {
      this.store.toggleBought(id);
    },
    remove(id) {
      this.store.removeItem(id);
    },
    clearFilters() {
      this.search = "";
      this.category = "All";
      this.showOnlyRemaining = false;
    },
  },
  mounted() {
    if (this.store.items.length === 0) this.store.fetchGroceries();
  },
};
</script>

<style scoped>
/* IMPORTANT: fixes input overflow */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.page {
  max-width: 1100px;
  margin: 0 auto;
}

.hero {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 18px;
  display: flex;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}

.h1 {
  margin: 0;
  font-size: 34px;
  letter-spacing: -0.5px;
}

.sub {
  margin: 6px 0 0;
  opacity: 0.75;
}

.stats {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.stat {
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 10px 12px;
  background: #f8fafc;
  min-width: 92px;
}

.stat.ok {
  background: #eef8ef;
}
.stat.warn {
  background: #fff6e8;
}

.k {
  font-size: 12px;
  opacity: 0.7;
  font-weight: 700;
}

.v {
  font-size: 20px;
  font-weight: 900;
  margin-top: 2px;
}

.grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 330px 1fr;
  gap: 14px;
  align-items: start;
}

.panel {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 14px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
}

.panel.big {
  padding: 16px;
}

.pTitle {
  font-weight: 900;
  font-size: 14px;
  opacity: 0.75;
  margin-bottom: 10px;
}

.divider {
  height: 1px;
  background: #eef2f7;
  margin: 14px 0;
}

.input,
.select {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  display: block;

  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 10px 12px;
  margin-bottom: 10px;
}

.check {
  display: flex;
  align-items: center;
  gap: 8px;
  user-select: none;
  margin: 6px 0 10px;
}

.ghost {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  display: block;

  border: 1px dashed #cbd5e1;
  background: #f8fafc;
  border-radius: 14px;
  padding: 10px 12px;
  cursor: pointer;
}
.ghost:hover {
  background: #f1f5f9;
}

.prog {
  display: grid;
  gap: 8px;
}

.bar {
  height: 10px;
  border-radius: 999px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  background: #f1f5f9;
}

.fill {
  height: 100%;
  background: #0f172a;
}

.listTop {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.pillRow {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pill {
  border: 1px solid #e5e7eb;
  background: #f8fafc;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
  opacity: 0.85;
}

.list {
  display: grid;
  gap: 10px;
  margin-top: 10px;
}

.empty {
  padding: 18px;
  border: 1px dashed #cbd5e1;
  border-radius: 16px;
  background: #f8fafc;
  opacity: 0.8;
}

.muted {
  opacity: 0.75;
}
.error {
  color: #b00020;
}

@media (max-width: 950px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
