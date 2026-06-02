import { ref, onUnmounted, type Ref } from "vue"

interface Instance {
    isOpen: Ref<boolean>
    close: () => void
}

export function createFloatingGroup() {
    let uid = 0
    const instances = new Map<string, Instance>()

    return function useFloatingGroup(options: { group?: string } = {}) {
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

        if (compositeId) {
            instances.set(compositeId, { isOpen, close })
            onUnmounted(() => { instances.delete(compositeId) })
        }

        return {
            isOpen,
            open,
            close,
            closeOthers,
        }
    }
}
