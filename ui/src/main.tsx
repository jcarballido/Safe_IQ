import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './supabase/client'
import './app/index.css'
// import App from './app/App'
import AppGate from './app/AppGate'

// const persistedTheme = localStorage.getItem("theme")
// if(persistedTheme) {
//   const theme: {state:{theme:"dark"|"light"}, version: number} = JSON.parse(persistedTheme)

//   document.documentElement.classList.toggle(
//     "dark",
//     theme.state.theme === "dark"
// )}else{
//   const darkPreference = window.matchMedia("(prefers-color-scheme: dark)").matches
//   if(darkPreference){
//     document.documentElement.classList.add("dark")
//   }
// }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppGate />
  </StrictMode>,
)
