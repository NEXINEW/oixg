import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    build: {
        lib: {
            entry: './index.ts',
            name: 'Floating',
            formats: ['es', 'cjs'],
            fileName: (format) => format === 'es' ? 'index.mjs' : 'index.cjs',
        },
        rollupOptions: {
            external: ['vue', '@floating-ui/vue', '@vueuse/core'],
            output: {
                globals: {
                    vue: 'Vue',
                    '@floating-ui/vue': 'FloatingUIVue',
                    '@vueuse/core': 'VueUse',
                },
                exports: 'named',
            },
        },
        outDir: 'dist',
    },
})
