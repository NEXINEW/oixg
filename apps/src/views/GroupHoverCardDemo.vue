<template>
    <div class="page">
        <h2>分组 HoverCard（互斥，仅一个显示）</h2>
        <div class="demo-row">
            <Floating v-model="cardA.isOpen.value" side="bottom" align="start" :offset="8">
                <span class="link" v-on="cardA.triggerEvents">分组 A</span>
                <template #content>
                    <div class="hover-card" v-on="cardA.contentEvents">
                        <h3>分组 A</h3>
                        <p>同组互斥。</p>
                    </div>
                </template>
            </Floating>
            <Floating v-model="cardB.isOpen.value" side="bottom" align="start" :offset="8">
                <span class="link" v-on="cardB.triggerEvents">分组 B</span>
                <template #content>
                    <div class="hover-card" v-on="cardB.contentEvents">
                        <h3>分组 B</h3>
                        <p>同组互斥。</p>
                    </div>
                </template>
            </Floating>
            <Floating v-model="cardC.isOpen.value" side="bottom" align="start" :offset="8">
                <span class="link" v-on="cardC.triggerEvents">分组 C</span>
                <template #content>
                    <div class="hover-card" v-on="cardC.contentEvents">
                        <h3>分组 C</h3>
                        <p>同组互斥。</p>
                    </div>
                </template>
            </Floating>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useHoverCard, Floating } from '@oixg/floating'

const cardA = useHoverCard({ group: 'card', hideDelay: 300 })
const cardB = useHoverCard({ group: 'card', hideDelay: 300 })
const cardC = useHoverCard({ group: 'card', hideDelay: 300 })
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

.link {
    color: #409eff;
    cursor: pointer;
    font-size: 14px;
}

.link:hover {
    text-decoration: underline;
}

.hover-card {
    padding: 16px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    min-width: 180px;
}

.hover-card h3 {
    margin: 0 0 8px;
    font-size: 14px;
}

.hover-card p {
    margin: 0;
    font-size: 13px;
    color: #666;
}

h2 {
    font-size: 18px;
    color: #333;
    margin: 0;
}
</style>
