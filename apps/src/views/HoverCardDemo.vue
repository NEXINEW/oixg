<template>
    <div class="page">
        <h2>HoverCard（悬停卡片，移入内容区保持打开）</h2>
        <div class="demo-row">
            <Floating v-model="cardA.isOpen.value" side="bottom" align="start" :offset="8">
                <span class="link" v-on="cardA.triggerEvents">查看 A</span>
                <template #content>
                    <div class="hover-card" v-on="cardA.contentEvents">
                        <h3>卡片 A</h3>
                        <p>悬停保持打开，互不影响。</p>
                    </div>
                </template>
            </Floating>
            <Floating v-model="cardB.isOpen.value" side="bottom" align="start" :offset="8">
                <span class="link" v-on="cardB.triggerEvents">查看 B</span>
                <template #content>
                    <div class="hover-card" v-on="cardB.contentEvents">
                        <h3>卡片 B</h3>
                        <p>各自独立，不同分组。</p>
                    </div>
                </template>
            </Floating>
            <Floating v-model="cardC.isOpen.value" side="bottom" align="start" :offset="8">
                <span class="link" v-on="cardC.triggerEvents">查看 C</span>
                <template #content>
                    <div class="hover-card" v-on="cardC.contentEvents">
                        <h3>卡片 C</h3>
                        <p>试试快速划过。</p>
                    </div>
                </template>
            </Floating>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useHoverCard, Floating } from '@oixg/floating'

const cardA = useHoverCard({ hideDelay: 200 })
const cardB = useHoverCard({ hideDelay: 200 })
const cardC = useHoverCard({ hideDelay: 200 })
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
