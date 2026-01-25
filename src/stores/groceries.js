import { defineStore } from "pinia";

export const useGroceriesStore = defineStore("groceries", {
  state: () => ({
    items: [],
    loading: false,
    error: null,
  }),

  getters: {
    boughtCount: (s) => s.items.filter((i) => i.bought).length,
    remainingCount: (s) => s.items.filter((i) => !i.bought).length,
    categories: (s) => {
      const set = new Set(s.items.map((i) => i.category).filter(Boolean));
      return ["All", ...Array.from(set).sort()];
    },
  },

  actions: {
    async fetchGroceries() {
      this.loading = true;
      this.error = null;
      try {
        const res = await fetch("/mock/groceries.json");
        if (!res.ok) throw new Error("Failed to load groceries");
        this.items = await res.json();
      } catch (e) {
        this.error = String(e?.message ?? e);
      } finally {
        this.loading = false;
      }
    },

    addItem(payload) {
      // payload: { name, qty, unit, category }
      this.items.unshift({
        id: crypto.randomUUID(),
        name: payload.name,
        qty: payload.qty,
        unit: payload.unit,
        category: payload.category,
        bought: false,
      });
    },

    toggleBought(id) {
      const it = this.items.find((x) => x.id === id);
      if (it) it.bought = !it.bought;
    },

    removeItem(id) {
      this.items = this.items.filter((x) => x.id !== id);
    },
  },
});
