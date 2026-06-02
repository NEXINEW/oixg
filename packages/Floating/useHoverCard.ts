import { ref, onUnmounted, type Ref } from "vue"

let uid = 0

interface Instance {
    isOpen: Ref<boolean>
    close: () => void
}

const instances = new Map<string, Instance>()

export interface UseHoverCardOptions {
    group?: string
    openDelay?: number
    hideDelay?: number
}

export function useHoverCard(options: UseHoverCardOptions = {}) {
    const { openDelay = 0, hideDelay = 0, group } = options

    const id = ++uid
    const compositeId = group ? `${group}:${id}` : null
    const isOpen = ref<boolean>(false)
    let openTimer: ReturnType<typeof setTimeout> | null = null
    let hideTimer: ReturnType<typeof setTimeout> | null = null

    function closeOthers() {
        if (!compositeId) return
        for (const [key, inst] of instances) {
            if (key !== compositeId && key.startsWith(`${group}:`)) {
                inst.close()
            }
        }
    }

    function clearTimers() {
        if (openTimer) {
            clearTimeout(openTimer)
            openTimer = null
        }
        if (hideTimer) {
            clearTimeout(hideTimer)
            hideTimer = null
        }
    }

    function open() {
        clearTimers()
        closeOthers()
        isOpen.value = true
    }

    function handleTriggerEnter() {
        if (hideTimer) {
            clearTimeout(hideTimer)
            hideTimer = null
        }
        if (openDelay > 0) {
            openTimer = setTimeout(open, openDelay)
        } else {
            open()
        }
    }

    function close() {
        clearTimers()
        isOpen.value = false
    }

    function handleHide() {
        clearTimers()
        if (hideDelay > 0) {
            hideTimer = setTimeout(close, hideDelay)
        } else {
            close()
        }
    }

    function handleContentEnter() {
        if (hideTimer) {
            clearTimeout(hideTimer)
            hideTimer = null
        }
    }

    if (compositeId) {
        instances.set(compositeId, { isOpen, close })
        onUnmounted(() => { instances.delete(compositeId) })
    }

    const triggerEvents = {
        mouseenter: handleTriggerEnter,
        mouseleave: handleHide,
    }

    const contentEvents = {
        mouseenter: handleContentEnter,
        mouseleave: handleHide,
    }

    return {
        isOpen,
        triggerEvents,
        contentEvents,
        open,
        close,
    }
}
