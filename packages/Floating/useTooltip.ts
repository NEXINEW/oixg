import { ref, onUnmounted, type Ref } from "vue"

let uid = 0

interface Instance {
    isOpen: Ref<boolean>
    close: () => void
}

const instances = new Map<string, Instance>()

export interface UseTooltipOptions {
    group?: string
    openDelay?: number
    closeDelay?: number
}

export function useTooltip(options: UseTooltipOptions = {}) {
    const { openDelay = 0, closeDelay = 0, group } = options

    const id = ++uid
    const compositeId = group ? `${group}:${id}` : null
    const isOpen = ref<boolean>(false)
    let openTimer: ReturnType<typeof setTimeout> | null = null
    let closeTimer: ReturnType<typeof setTimeout> | null = null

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
        if (closeTimer) {
            clearTimeout(closeTimer)
            closeTimer = null
        }
    }

    function open() {
        clearTimers()
        closeOthers()
        isOpen.value = true
    }

    function handleOpen() {
        clearTimers()
        closeOthers()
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

    function handleClose() {
        if (closeDelay > 0) {
            closeTimer = setTimeout(close, closeDelay)
        } else {
            close()
        }
    }

    if (compositeId) {
        instances.set(compositeId, { isOpen, close })
        onUnmounted(() => { instances.delete(compositeId) })
    }

    const triggerEvents = {
        mouseenter: handleOpen,
        mouseleave: handleClose,
        focus: handleOpen,
        blur: handleClose,
    }

    return {
        isOpen,
        triggerEvents,
        open,
        close,
    }
}
