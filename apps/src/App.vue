<template>
    <div class="app">
        <nav class="nav">
            <router-link to="/tooltip" class="nav-link">Tooltip</router-link>
            <router-link to="/dropdown" class="nav-link">Dropdown</router-link>
            <router-link to="/hovercard" class="nav-link">HoverCard</router-link>
            <router-link to="/group-hovercard" class="nav-link">分组 HoverCard</router-link>
            <router-link to="/float" class="nav-link">Float</router-link>
        </nav>
        <router-view />
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.app {
    max-width: 800px;
    margin: 0 auto;
    padding: 60px 20px;
    text-align: center;
}

.nav {
    display: flex;
    gap: 16px;
    justify-content: center;
    margin-bottom: 48px;
}

.nav-link {
    padding: 8px 20px;
    border: 1px solid #ddd;
    border-radius: 6px;
    background: #fff;
    color: #333;
    cursor: pointer;
    font-size: 14px;
    text-decoration: none;
    transition: all 0.2s;
}

.nav-link:hover {
    border-color: #409eff;
    color: #409eff;
}

.nav-link.router-link-active {
    border-color: #409eff;
    background: #ecf5ff;
    color: #409eff;
}
</style>
