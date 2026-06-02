<template>
    <div class="page">
        <h2>Tooltip（hover 触发）</h2>
        <div class="demo-row">
            <Floating v-model="tooltipA.isOpen.value" side="top" align="center" :offset="6">
                <button class="btn" v-on="tooltipA.triggerEvents">A</button>
                <template #content>
                    <div class="tooltip-content">按钮 A</div>
                </template>
            </Floating>
            <Floating v-model="tooltipB.isOpen.value" side="top" align="center" :offset="6">
                <button class="btn" v-on="tooltipB.triggerEvents">B</button>
                <template #content>
                    <div class="tooltip-content">按钮 B</div>
                </template>
            </Floating>
        </div>
        <div class="demo-row">
            <Floating v-model="tooltipC.isOpen.value" side="top" align="center" :offset="6">
                <button class="btn" v-on="tooltipC.triggerEvents">A</button>
                <template #content>
                    <div class="tooltip-content">按钮 A</div>
                </template>
            </Floating>
            <Floating v-model="tooltipD.isOpen.value" side="top" align="center" :offset="6">
                <button class="btn" v-on="tooltipD.triggerEvents">B</button>
                <template #content>
                    <div class="tooltip-content">按钮 B</div>
                </template>
            </Floating>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useTooltip, Floating } from '@oixg/floating'

const tooltipA = useTooltip({
    group: 'xx',
    closeDelay: 1000
})
const tooltipB = useTooltip({
    group: 'xx',
    closeDelay: 1000
})
const tooltipC = useTooltip({
    group: 'AA',
    closeDelay: 1000
})
const tooltipD = useTooltip({
    group: 'AA',
    closeDelay: 1000
})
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

.tooltip-content {
    padding: 6px 12px;
    background: #333;
    color: #fff;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
}

h2 {
    font-size: 18px;
    color: #333;
    margin: 0;
}
</style>
