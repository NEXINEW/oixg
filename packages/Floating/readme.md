# @oixg/floating

> **注意：仅支持 Vue 3.5+（使用了 `useTemplateRef`）**

高度定制化的项目里，二次封装是常态。市面上的组件库的浮层把交互和样式绑在一起，改样式只能靠 override。

这个库把交互抽成 composable，UI 你自己拼。基于 [@floating-ui/vue](https://floating-ui.com/) 的位置计算和 [@vueuse/core](https://vueuse.org/)，提供三种交互模式。

比如用 `useTooltip` 加上你的按钮拼成 `IconBtnWithTip`"。

## 安装

```bash
npm install @oixg/floating
```

## 组件

### `<Floating>`

渲染浮层的容器组件。通过 `side`、`align`、`offset` 控制位置。组件内置 `onClickOutside`，点击浮层外部区域自动关闭。

```vue
<script setup lang="ts">
import { Floating } from '@oixg/floating'
import { useDropdown } from '@oixg/floating'

const { isOpen, triggerEvents } = useDropdown()
</script>

<template>
  <Floating v-model="isOpen" side="bottom" align="start" :offset="8">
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

> 注意：`<Floating>` 内置了 `onClickOutside`，任何浮层点击外部都会关闭。tooltip 场景下同样生效。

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

#### 配置

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `group` | `string` | - | 同一 composable 类型内互斥，同组浮层同时只能打开一个 |

#### 返回值

| 返回值 | 类型 | 说明 |
|--------|------|------|
| `isOpen` | `Ref<boolean>` | 浮层开关状态 |
| `triggerEvents` | `{ click: () => void }` | 绑定到触发元素的事件 |
| `open` | `() => void` | 手动打开 |
| `close` | `() => void` | 手动关闭 |
| `toggle` | `() => void` | 切换开关状态 |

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

`triggerEvents` 包含 `mouseenter` / `mouseleave` / `focus` / `blur`，同时支持鼠标和键盘聚焦触发。

#### 配置

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `group` | `string` | - | 同一 composable 类型内互斥 |
| `openDelay` | `number` | `0` | 打开延迟（毫秒） |
| `closeDelay` | `number` | `0` | 关闭延迟（毫秒） |

#### 返回值

| 返回值 | 类型 | 说明 |
|--------|------|------|
| `isOpen` | `Ref<boolean>` | 浮层开关状态 |
| `triggerEvents` | `{ mouseenter; mouseleave; focus; blur }` | 绑定到触发元素的事件 |
| `open` | `() => void` | 手动打开 |
| `close` | `() => void` | 手动关闭 |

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

需要将 `contentEvents` 绑定到浮层内容上，这样鼠标移入内容区域时浮层不会关闭。

#### 配置

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `group` | `string` | - | 同一 composable 类型内互斥 |
| `openDelay` | `number` | `0` | 打开延迟（毫秒） |
| `hideDelay` | `number` | `0` | 关闭延迟（毫秒） |

#### 返回值

| 返回值 | 类型 | 说明 |
|--------|------|------|
| `isOpen` | `Ref<boolean>` | 浮层开关状态 |
| `triggerEvents` | `{ mouseenter; mouseleave }` | 绑定到触发元素的事件 |
| `contentEvents` | `{ mouseenter; mouseleave }` | 绑定到浮层内容的事件 |
| `open` | `() => void` | 手动打开 |
| `close` | `() => void` | 手动关闭 |

## Group 互斥机制

给同一 composable 类型（`useDropdown` / `useTooltip` / `useHoverCard`）传入相同的 `group` 名称，同组内的浮层同时只能打开一个，关闭其他。不同 composable 类型之间即使 group 名相同也不会互斥。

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
