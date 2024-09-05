<template>
    <div class="max-w-md mx-auto">
        <h2 class="text-2xl font-bold mb-4">{{ isEditing ? "Edit Task" : "Create Task" }}</h2>
        <form @submit.prevent="submitForm" class="space-y-4">
            <div>
                <label for="title" class="block mb-1">Title:</label>
                <input id="title" v-model="task.title" required class="w-full px-3 py-2 border rounded">
            </div>
            <div>
                <label for="description" class="block mb-1">Description:</label>
                <textarea id="description" v-model="task.description" class="w-full px-3 py-2 border rounded"></textarea>
            </div>
            <div>
                <label class="flex items-center">
                    <input type="checkbox" v-model="task.completed" class="mr-2">
                    Completed
                </label>
            </div>
            <button type="submit" class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                {{ isEditing ? "Update" : "Create" }}
            </button>
        </form>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTaskStore } from "../stores/taskStore";


const route = useRoute();
const router = useRouter();
const taskStore = useTaskStore();

const task = ref({
    title: "",
    description: "",
    completed: false,
});

const isEditing = computed(() => !!route.params.id);

onMounted(async () => {
    if (isEditing.value) {
        const taskId = route.params.id;
        const existingTask = taskStore.tasks.find(
            (t) => t.id === parseInt(taskId)
        );
        if (existingTask) {
            task.value = { ...existingTask };
        } else {
            // Fetch the task if it's not in the store
            try {
                const response = await fetch(`/api/tasks/${taskId}`);
                task.value = await response.json();
            } catch (error) {
                console.error("Error fetching task:", error);
            }
        }
    }
});

const submitForm = async () => {
    if (isEditing.value) {
        await taskStore.updateTask(task.value);
    } else {
        await taskStore.addTask(task.value);
    }
    router.push("/tasks");
};
</script>
