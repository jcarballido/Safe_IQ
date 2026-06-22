import { colorMap } from "../../constants/colorTheme.constants"
import SecondaryActionButton from "../../shared/SecondaryActionButton"
import BottomFixedUserComponent from "./BottomFixedUserComponent"
import StoredConversations from "./StoredConversations"
import TitleCard from "./TitleCard"
import PencilSVG from "../../assets/pencil.svg"
import SearchSVG from "../../assets/search.svg"
// import { useMessageStore } from "../../stores/message.store"
import useInteraction from "../../hooks/useInteraction.hooks"
import { useConversationStore } from "../../stores/conversation.store"
import { useEffect, useState } from "react"
// import { useThemeStore } from "../../stores/theme.store"

const Aside = ({state}:{state:{showSidebar: boolean, setShowSidebar: React.Dispatch<React.SetStateAction<boolean>>}}) => {

  // const setActiveConversation  = useMessageStore(s => s.setActiveConversation)
  const { setActiveConversation, activeConversation } = useConversationStore()
  const { disabled } = useInteraction()
  // const {toggleTheme} = useThemeStore()
  const { showSidebar, setShowSidebar } = state
  const [ showSlide, setShowSlide ] = useState(false)
  

  const newChat = () => {
    console.log("NEW CHAT STARTED")
    setActiveConversation()
  }

  // useEffect(() => {
  //   if(!showSidebar) return
  //   document.addEventListener("mousedown",() => setShowSidebar(false))
  //   return document.removeEventListener("mousedown",() => setShowSidebar(false))
  // },[showSidebar])
  
  return(
    <aside className={`bg-[#1F2128] dark:bg-[#0F1015] transition duration-300 ease-in-out fixed h-full ${showSidebar ? "translate-x-0":"-translate-x-full"} w-full sm:relative sm:translate-x-0  flex flex-col flex-none gap-2 text-white p-2 sm:overflow-hidden sm:w-56 sm:min-w-0 min-w-67.5 overflow-hidden z-10`}>
      <TitleCard showSidebar={showSidebar} setShowSidebar={setShowSidebar} showSlide={showSlide} setShowSlide={setShowSlide} />
      <div className="flex flex-col gap-2 justify-start font-medium ">
        <div className="border-2 border-red-600 rounded-xl" onClick={()=>setShowSidebar(false)}>
          <SecondaryActionButton
            action={'New Request'}
            clickHandler={newChat} 
            disabled={disabled || activeConversation.conversationId.storage === null}
            icon={<img src={PencilSVG}/>}
          />
        </div>
        {/* <div className="border-2 border-red-600 rounded-xl"> */}
          <SecondaryActionButton
            action={'Search Requests'}
            clickHandler={()=>{console.log("SEARCH CLICKED")}}
            disabled={disabled}
            icon={<img src={SearchSVG}/>}
          />
        {/* </div> */}
      </div>
      <div className="grow flex flex-col gap-2">
        <h1 className="whitespace-nowrap text-gray-300 font-semibold">
          Recent Requests
        </h1>
        <StoredConversations sidebarShown={showSidebar} setSidebarShown={setShowSidebar} />
      </div>
      <BottomFixedUserComponent showSlide={showSlide} setShowSlide={setShowSlide}/>
    </aside>
  )
}

export default Aside