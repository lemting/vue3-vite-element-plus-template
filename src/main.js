import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router'
import store from '@/store'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import '@/assets/styles/base.less'

const app = createApp(App)

// 路由
app.use(router)
// veux
app.use(store)
// 注册图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// 挂载
app.mount('#app')
