import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", redirect: "/summary" },

  {
    path: "/summary",
    name: "summary",
    component: () => import("../views/summary.vue"),
  },
  {
    path: "/groceries",
    name: "groceries",
    component: () => import("../views/groceries.vue"),
  },
  {
    path: "/groceries/:id",
    name: "grocerySpecs",
    component: () => import("../views/groceryspecs.vue"),
    props: true,
  },

  {
    path: "/:catchAll(.*)",
    name: "notFound",
    component: () => import("../views/404.vue"),
  },
];

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
