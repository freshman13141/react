import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite' //自动导入vue中的组件
import Components from 'unplugin-vue-components/vite' //自动导入UI组件 如 element-plus
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers' 
import { createHtmlPlugin } from 'vite-plugin-html'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),// register vueDevTools before createHtmlPlugin
    vueDevTools(),
    createHtmlPlugin({}),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [
        ElementPlusResolver({importStyle:"sass"})
      ],
    }),
    
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/css/index.scss" as *;`,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
