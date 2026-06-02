import { createFloatingGroup } from "./useFloatingBase"

const useFloatingGroup = createFloatingGroup()

export interface UseHoverCardOptions {
    group?: string
    openDelay?: number
    hideDelay?: number
}

export function useHoverCard(options: UseHoverCardOptions = {}) {
    const { openDelay = 0, hideDelay = 0, group } = options
    const { isOpen, open: baseOpen, close: baseClose } = useFloatingGroup({ group })

    let openTimer: ReturnType<typeof setTimeout> | null = null
    let hideTimer: ReturnType<typeof setTimeout> | null = null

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
        baseOpen()
    }

    function close() {
        clearTimers()
        baseClose()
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
