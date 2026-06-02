<template>
    <div class="w-1000 h-500 flex justify-center items-center">
        <button ref="reference">按钮</button>
        <div class="p-4 bg-orange-200" :style="floatingStyles" ref="floating">提示</div>
        <div ref="arrow" class=""></div>
    </div>
</template>
<script setup lang="ts">
import { offset, shift, flip, arrow, useFloating, autoPlacement, autoUpdate, Placement } from '@floating-ui/vue';
import { computed, useTemplateRef } from 'vue';

type Side = 'top' | 'bottom' | 'left' | 'right'
type Align = 'start' | 'center' | 'end'

const reference = useTemplateRef('reference')
const floating = useTemplateRef('floating')
const elearrow = useTemplateRef('arrow')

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

const { floatingStyles } = useFloating(reference, floating, {
    placement: 'left-end',
    middleware: [offset(10), flip(), arrow({ element: elearrow })],
    whileElementsMounted: autoUpdate,
});
</script>