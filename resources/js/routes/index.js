// resources/js/routes/index.js

import { createWebHistory, createRouter } from "vue-router";

const routes = [
    {
        path: "/home",
        name: "home",
        component: () => import("./../pages/HomeView.vue"),
    },
    {
        path: "/about",
        name: "about",
        component: () => import("./../pages/AboutView.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;