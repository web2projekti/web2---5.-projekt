import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", name: "dashboard", component: () => import("../views/DashboardView.vue") },
  { path: "/tasks", name: "tasks", component: () => import("../views/TasksView.vue") },
  { path: "/about", name: "about", component: () => import("../views/AboutView.vue") },
  { path: "/tasks/:id", name: "taskDetails", component: () => import("../views/TaskDetailsView.vue") },
  { path: "/:catchAll(.*)", name: "notFound", component: () => import("../views/NotFoundView.vue") },
];

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});