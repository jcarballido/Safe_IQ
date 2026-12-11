import { useEffect, useRef, useState } from "react"
// import { useAppStateStore } from "../stores/appState.store"
import { useAuthStore } from "../stores/auth.store"
import App from "./App"
import SplashScreen from "./SplashScreen"
import { useThemeStore } from "../stores/theme.store"
// import { useConversationStore } from "../stores/conversation.store"


const AppGate = () => {
  const { authStatus } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const [ showSplash, setShowSplash ] = useState<boolean>(true) 
  const [ isLeaving, setIsLeaving ] = useState(false)

  // console.log("Auth Status: ", authStatus.status)
  // console.log("SESSION:", authStatus.session )
  // console.log("PERFORMANCE RUNNING")
  const start = useRef(performance.now())
  // console.log(start)
  // const { getStoredConversationMetadata } = useConversationStore()
  // const [ pinged, setPinged ] = useState<boolean>(false)

  useEffect(() => {
    if(authStatus.status !== "loading"){
      const elapsed = performance.now()
      console.log("ELAPSED TIME: ", elapsed)
      if(elapsed - start.current < 3000){
        console.log("TIME LESS THAN THRESHOLD")
        setTimeout(()=>{
          setIsLeaving(true)
          setTimeout(()=>setShowSplash(false),500)
        }, (3000-(elapsed-start.current)))
      }else{
        console.log("TIME EXCEEDS THRESHOLD")
        setIsLeaving(true)
        setTimeout(()=>setShowSplash(false),500)
      }
    }
  },[authStatus.status])

  useEffect(() => {
    const persistedTheme = localStorage.getItem("theme")
    console.log("PERSISTED THEME:")
    console.log(persistedTheme)
    const theme: {state:{theme:"dark"|"light"}, version: number} = JSON.parse(persistedTheme!) || {state:{theme:"light"}, version:0} 
    if(!persistedTheme) localStorage.setItem("theme",JSON.stringify(theme))
    document.documentElement.classList.toggle(
      "dark",
      theme.state.theme === "dark"
    )
  },[theme])
  
    return (
      <>
        <App /> 
        { showSplash && <SplashScreen isLeaving={isLeaving} />}
      </>
    )



}

export default AppGate