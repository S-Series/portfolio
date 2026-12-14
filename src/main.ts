import { createApp } from 'vue'

import './styles/main.css'
import App from './App.vue'
import router from './router'
import { vStick } from './directives/stick'
import { vTape } from './directives/tape'

const app = createApp(App)

app.use(router)
app.directive('stick', vStick)
app.directive('tape', vTape)

app.mount('#app')
