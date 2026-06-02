import { createFloatingGroup } from "./useFloatingBase"

const useFloatingGroup = createFloatingGroup()

export interface UseTooltipOptions {
    group?: string
    openDelay?: number
    closeDelay?: number
}

export function useTooltip(options: UseTooltipOptions = {}) {
    const { openDelay = 0, closeDelay = 0, group } = options
    const { isOpen, open: baseOpen, close: baseClose, closeOthers } = useFloatingGroup({ group })

    let openTimer: ReturnType<typeof setTimeout> | null = null
    let closeTimer: ReturnType<typeof setTimeout> | null = null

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
        baseOpen()
    }

    function close() {
        clearTimers()
        baseClose()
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

    function handleClose() {
        if (closeDelay > 0) {
            closeTimer = setTimeout(close, closeDelay)
        } else {
            close()
        }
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
