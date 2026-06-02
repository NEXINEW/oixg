<template>
    <div ref="reference">
        <slot />
        <div v-if="open" :style="floatingStyles" ref="content">
            <slot name='content' />
        </div>
    </div>
</template>
<script setup lang="ts">
import { offset, flip, useFloating, autoUpdate, Placement } from '@floating-ui/vue';
import { computed, useTemplateRef } from 'vue';
import { onClickOutside } from '@vueuse/core';

type Side = 'top' | 'bottom' | 'left' | 'right'
type Align = 'start' | 'center' | 'end'

const reference = useTemplateRef('reference')
const content = useTemplateRef('content')

const open = defineModel<boolean>({ default: false })

const props = withDefaults(defineProps<{
    side?: Side
    align?: Align
    offset?: number
}>(), {
    side: 'bottom',
    align: 'start',
    offset: 4,
})

const placement = computed<Placement>(() => {
    if (props.align === 'center') return props.side
    return `${props.side}-${props.align}` as Placement
})

const { floatingStyles } = useFloating(reference, content, {
    placement,
    middleware: [offset(props.offset), flip()],
    whileElementsMounted: autoUpdate,
});

onClickOutside(reference, () => {
    open.value = false
});
</script>