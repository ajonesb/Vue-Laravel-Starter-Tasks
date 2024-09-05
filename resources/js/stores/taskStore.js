import { defineStore } from "pinia";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:8000";

export const useTaskStore = defineStore("task", {
    state: () => ({
        tasks: [],
    }),
    actions: {
        async fetchTasks() {
            try {
                const response = await axios.get("/api/tasks");
                this.tasks = response.data;
            } catch (error) {
                console.error("Error fetching tasks:", error);
            }
        },
        async addTask(task) {
            try {
                const response = await axios.post("/api/tasks", task);
                this.tasks.push(response.data);
            } catch (error) {
                console.error("Error adding task:", error);
            }
        },
        async updateTask(task) {
            try {
                await axios.put(`/api/tasks/${task.id}`, task);
                const index = this.tasks.findIndex((t) => t.id === task.id);
                if (index !== -1) this.tasks[index] = task;
            } catch (error) {
                console.error("Error updating task:", error);
            }
        },
        async deleteTask(taskId) {
            try {
                await axios.delete(`/api/tasks/${taskId}`);
                this.tasks = this.tasks.filter((task) => task.id !== taskId);
            } catch (error) {
                console.error("Error deleting task:", error);
            }
        },
    },
});
