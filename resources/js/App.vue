<template>
    <div id="app" class="container mx-auto p-4">
        <nav class="mb-4">
            <router-link to="/" class="text-blue-500 hover:text-blue-700 mr-4">Home</router-link>
            <router-link to="/tasks" class="text-blue-500 hover:text-blue-700">Tasks</router-link>
        </nav>
        <router-view></router-view>
    </div>
</template>

<script setup>
// No additional logic needed for this component
</script>
