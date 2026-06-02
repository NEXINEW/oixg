import { ref, onUnmounted, type Ref } from "vue"

let uid = 0

interface Instance {
    isOpen: Ref<boolean>
    close: () => void
}

const instances = new Map<string, Instance>()

export interface UseDropdownOptions {
    group?: string
}

export function useDropdown(options: UseDropdownOptions = {}) {
    const { group } = options

    const id = ++uid
    const compositeId = group ? `${group}:${id}` : null
    const isOpen = ref<boolean>(false)

    function closeOthers() {
        if (!compositeId) return
        for (const [key, inst] of instances) {
            if (key !== compositeId && key.startsWith(`${group}:`)) {
                inst.close()
            }
        }
    }

    function open() {
        closeOthers()
        isOpen.value = true
    }

    function close() {
        isOpen.value = false
    }

    function toggle() {
        if (isOpen.value) {
            close()
        } else {
            closeOthers()
            isOpen.value = true
        }
    }

    if (compositeId) {
        instances.set(compositeId, { isOpen, close })
        onUnmounted(() => { instances.delete(compositeId) })
    }

    const triggerEvents = {
        click: toggle,
    }

    return {
        isOpen,
        triggerEvents,
        open,
        toggle,
        close,
    }
}
