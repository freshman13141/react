// main.ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'//导入element-plus
import 'element-plus/dist/index.css'  //导入element-plus样式
import App from './App.vue'
import locale from 'element-plus/dist/locale/zh-cn.js'
const app = createApp(App)

app.use(ElementPlus, { locale })
app.mount('#app')