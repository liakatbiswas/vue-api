import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import axios from 'axios'

axios.defaults.baseURL = "https://laravel-api.test"

createApp(App).use(router).mount('#app')
