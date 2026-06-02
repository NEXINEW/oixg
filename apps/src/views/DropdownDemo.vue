<template>
    <div class="page">
        <h2>Dropdown（点击切换，分组互斥）</h2>
        <div class="demo-row">
            <Floating v-model="menuA.isOpen.value" side="bottom" align="start" :offset="4">
                <button class="btn" v-on="menuA.triggerEvents">菜单 A</button>
                <template #content>
                    <ul class="dropdown-menu">
                        <li>选项一</li>
                        <li>选项二</li>
                        <li>选项三</li>
                    </ul>
                </template>
            </Floating>
            <Floating v-model="menuB.isOpen.value" side="bottom" align="start" :offset="4">
                <button class="btn" v-on="menuB.triggerEvents">菜单 B</button>
                <template #content>
                    <ul class="dropdown-menu">
                        <li @click="menuB.close">选项甲</li>
                        <li @click="menuB.close">选项乙</li>
                        <li @click="menuB.close">选项丙</li>
                    </ul>
                </template>
            </Floating>
            <Floating v-model="menuC.isOpen.value" side="bottom" align="start" :offset="4">
                <button class="btn" v-on="menuC.triggerEvents">菜单 C</button>
                <template #content>
                    <ul class="dropdown-menu">
                        <li @click="menuC.close">选项 X</li>
                        <li @click="menuC.close">选项 Y</li>
                        <li @click="menuC.close">选项 Z</li>
                    </ul>
                </template>
            </Floating>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useDropdown, Floating } from '@oixg/floating'

const menuA = useDropdown({ group: 'menu' })
const menuB = useDropdown({ group: 'menu' })
const menuC = useDropdown({ group: 'menu' })
</script>

<style scoped>
.page {
    text-align: center;
}

.demo-row {
    display: flex;
    gap: 24px;
    justify-content: center;
    margin-top: 20px;
    margin-bottom: 60px;
}

.btn {
    padding: 8px 20px;
    border: 1px solid #ddd;
    border-radius: 6px;
    background: #fff;
    cursor: pointer;
    font-size: 14px;
}

.btn:hover {
    border-color: #409eff;
    color: #409eff;
}

.dropdown-menu {
    list-style: none;
    margin: 0;
    padding: 4px 0;
    width: 120px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.dropdown-menu li {
    padding: 8px 16px;
    cursor: pointer;
    font-size: 14px;
}

.dropdown-menu li:hover {
    background: #f5f7fa;
}

h2 {
    font-size: 18px;
    color: #333;
    margin: 0;
}
</style>
