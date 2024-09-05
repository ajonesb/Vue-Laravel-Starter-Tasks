<template>
    <div>
        <h2 class="text-2xl font-bold mb-4">Tasks</h2>
        <router-link to="/tasks/create" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 inline-block">Create New Task</router-link>
        <ul class="space-y-2">
            <li v-for="task in taskStore.tasks" :key="task.id" class="bg-white shadow-md rounded p-4">
                <span :class="{'line-through': task.completed}">{{ task.title }}</span>
                <div class="mt-2">
                    <button @click="editTask(task)" class="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-2 rounded mr-2">Edit</button>
                    <button @click="taskStore.deleteTask(task.id)" class="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded">Delete</button>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useTaskStore } from "../stores/taskStore";

const router = useRouter();
const taskStore = useTaskStore();

onMounted(() => {
    taskStore.fetchTasks();
});

const editTask = (task) => {
    router.push(`/tasks/${task.id}/edit`);
};
</script>
