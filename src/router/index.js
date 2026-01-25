import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", name: "dashboard", component: () => import("../views/DashboardView.vue") },
  { path: "/groceries", name: "groceries", component: () => import("../views/GroceriesView.vue") },
  { path: "/groceries/:id", name: "groceryDetails", component: () => import("../views/GroceryDetailsView.vue") },
  { path: "/about", name: "about", component: () => import("../views/AboutView.vue") },
  { path: "/:catchAll(.*)", name: "notFound", component: () => import("../views/NotFoundView.vue") },
];

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
