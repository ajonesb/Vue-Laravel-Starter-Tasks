import { createRouter, createWebHistory } from "vue-router";
import Home from "../components/Home.vue";
import TaskList from "../components/TaskList.vue";
import TaskForm from "../components/TaskForm.vue";

const routes = [
    { path: "/", component: Home },
    { path: "/tasks", component: TaskList },
    { path: "/tasks/create", component: TaskForm },
    { path: "/tasks/:id/edit", component: TaskForm, props: true },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
