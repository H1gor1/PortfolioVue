import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './composables/reveal.js'
import './styles/tokens.css'
import './styles/base.css'
import './styles/clube.css'

createApp(App).directive('reveal', reveal).mount('#app')
