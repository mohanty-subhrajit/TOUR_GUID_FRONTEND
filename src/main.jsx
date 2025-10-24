import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import 'aos/dist/aos.css'
import { MantineProvider } from '@mantine/core'
import AOS from 'aos'

// Initialize AOS
AOS.init({
  duration: 1000,
  once: false,
  mirror: true
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider>
      <App />
    </MantineProvider>
  </React.StrictMode>,
)
