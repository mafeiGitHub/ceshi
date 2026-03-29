import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './style.css'
import App from './App.vue'
import router from './router'
import config from './config'
import axios from 'axios'

function helloWorld() {
  console.log('hello world')
}

axios.get(config.mockApi+"/login").then(res => {
  console.log(res.data);
})
 const app = createApp(App)
app.use(router)
app.use(ElementPlus).mount('#app')
// console.log("环境变量：",import.meta.env);

