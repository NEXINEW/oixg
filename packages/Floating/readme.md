# @oixg/floating

Floating UI components for Vue 3. 基于 [@floating-ui/vue](https://floating-ui.com/) 和 [@vueuse/core](https://vueuse.org/) 构建，提供三种开箱即用的浮层交互模式。

## 安装

```bash
npm install @oixg/floating
```

## 组件

### `<Floating>`

渲染浮层的容器组件。通过 `side`、`align`、`offset` 控制位置。

```vue
<script setup lang="ts">
import { Floating } from '@oixg/floating'
import { useDropdown } from '@oixg/floating'

const { isOpen, triggerEvents } = useDropdown()
</script>

<template>
  <Flooating v-model="isOpen" side="bottom" align="start" :offset="8">
    <button v-on="triggerEvents">菜单</button>
    <template #content>
      <div class="menu">下拉菜单内容</div>
    </template>
  </Floating>
</template>
```

#### Props

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | 浮层展开方向 |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | 对齐方式 |
| `offset` | `number` | `4` | 浮层与触发元素的间距 |

## Composables

### `useDropdown(options?)`

点击触发，再次点击或点击外部关闭。常用于下拉菜单、选择器。

```vue
<script setup lang="ts">
import { Floating, useDropdown } from '@oixg/floating'

const { isOpen, triggerEvents } = useDropdown({ group: 'menu' })
</script>

<template>
  <Floating v-model="isOpen" side="bottom" align="start">
    <button v-on="triggerEvents">点击打开</button>
    <template #content>
      <div>内容</div>
    </template>
  </Floating>
</template>
```

### `useTooltip(options?)`

鼠标悬停或聚焦时打开，离开时关闭。支持延迟控制。

```vue
<script setup lang="ts">
import { Floating, useTooltip } from '@oixg/floating'

const { isOpen, triggerEvents } = useTooltip({
  openDelay: 200,
  closeDelay: 100,
})
</script>

<template>
  <Floating v-model="isOpen" side="top" align="center" :offset="6">
    <button v-on="triggerEvents">悬停查看</button>
    <template #content>
      <div class="tooltip">提示信息</div>
    </template>
  </Floating>
</template>
```

### `useHoverCard(options?)`

类似 tooltip，但用户可以将鼠标移入浮层内容区域而不关闭。常用于预览卡片、弹出信息面板。

```vue
<script setup lang="ts">
import { Floating, useHoverCard } from '@oixg/floating'

const { isOpen, triggerEvents, contentEvents } = useHoverCard({
  openDelay: 300,
  hideDelay: 200,
})
</script>

<template>
  <Floating v-model="isOpen" side="right" align="start">
    <span v-on="triggerEvents">悬停预览</span>
    <template #content>
      <div v-on="contentEvents" class="hover-card">
        悬浮在内容上不会关闭
      </div>
    </template>
  </Floating>
</template>
```

#### 配置

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `group` | `string` | - | 同一组内互斥，同组浮层同时只能打开一个 |
| `openDelay` | `number` | `0` | 打开延迟（毫秒） |
| `closeDelay` / `hideDelay` | `number` | `0` | 关闭延迟（毫秒） |

## Group 互斥机制

给 composable 传入相同的 `group` 名称，同组内的浮层同时只能打开一个，关闭其他：

```vue
<script setup lang="ts">
import { useDropdown } from '@oixg/floating'

const menu1 = useDropdown({ group: 'navbar' })
const menu2 = useDropdown({ group: 'navbar' })
const menu3 = useDropdown({ group: 'navbar' })
</script>

<template>
  <Floating v-model="menu1.isOpen">
    <button v-on="menu1.triggerEvents">菜单一</button>
  </Floating>
  <Floating v-model="menu2.isOpen">
    <button v-on="menu2.triggerEvents">菜单二</button>
  </Floating>
  <Floating v-model="menu3.isOpen">
    <button v-on="menu3.triggerEvents">菜单三</button>
  </Floating>
</template>
```
