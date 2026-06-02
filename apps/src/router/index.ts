import { createRouter, createWebHistory } from 'vue-router'
import TooltipDemo from '../views/TooltipDemo.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            redirect: '/tooltip'
        },
        {
            path: '/tooltip',
            name: 'Tooltip',
            component: TooltipDemo
        },
        {
            path: '/dropdown',
            name: 'Dropdown',
            component: () => import('../views/DropdownDemo.vue')
        },
        {
            path: '/hovercard',
            name: 'HoverCard',
            component: () => import('../views/HoverCardDemo.vue')
        },
        {
            path: '/group-hovercard',
            name: 'GroupHoverCard',
            component: () => import('../views/GroupHoverCardDemo.vue')
        },
        {
            path: '/float',
            name: 'Float',
            component: () => import('../views/FloatDemo.vue')
        }
    ]
})

export default router
