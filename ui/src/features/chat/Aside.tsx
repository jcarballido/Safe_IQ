import SecondaryActionButton from "../../shared/SecondaryActionButton"
import BottomFixedUserComponent from "./BottomFixedUserComponent"
import StoredConversations from "./StoredConversations"
import TitleCard from "./TitleCard"
import PencilSVG from "../../assets/pencil.svg"
import SearchSVG from "../../assets/search.svg"
// import { useMessageStore } from "../../stores/message.store"
import useInteraction from "../../hooks/useInteraction.hooks"
import { useConversationStore } from "../../stores/conversation.store"
import { useRef, useState } from "react"
// import { useThemeStore } from "../../stores/theme.store"

const Aside = ({state}:{state:{showSidebar: boolean, setShowSidebar: React.Dispatch<React.SetStateAction<boolean>>}}) => {

  // const setActiveConversation  = useMessageStore(s => s.setActiveConversation)
  const { setActiveConversation, activeConversation } = useConversationStore()
  const { disabled } = useInteraction()
  // const {toggleTheme} = useThemeStore()
  const { showSidebar, setShowSidebar } = state
  const [ showSlide, setShowSlide ] = useState(false)
  const [ showSearchNotice, setShowSearchNotice ] = useState(false)
  const searchNoticeTimeoutRef = useRef<number | null>(null)

  const newChat = () => {
    console.log("NEW CHAT STARTED")
    setActiveConversation()
  }

  const searchRequests = () => {
    console.log("SEARCH CLICKED")
    setShowSearchNotice(true)

    if(searchNoticeTimeoutRef.current) window.clearTimeout(searchNoticeTimeoutRef.current)
    searchNoticeTimeoutRef.current = window.setTimeout(() => setShowSearchNotice(false), 2000)
  }

  // useEffect(() => {
  //   if(!showSidebar) return
  //   document.addEventListener("mousedown",() => setShowSidebar(false))
  //   return document.removeEventListener("mousedown",() => setShowSidebar(false))
  // },[showSidebar])
  
  return(
    <aside className={`bg-[#1F2128] dark:bg-[#0F1015] text-gray-100 transition-transform duration-300 ease-in-out fixed h-full ${showSidebar ? "translate-x-0":"-translate-x-full"} w-full sm:relative sm:translate-x-0 flex flex-col flex-none gap-4 p-4 sm:p-3 sm:overflow-hidden sm:w-56 sm:min-w-0 border-r border-white/5 dark:border-white/10 min-w-67.5 overflow-hidden z-10`}>
      <TitleCard showSidebar={showSidebar} setShowSidebar={setShowSidebar} showSlide={showSlide} setShowSlide={setShowSlide} />
      <div className="flex flex-col gap-1.5 justify-start text-sm font-medium">
        <div className="rounded-xl bg-red-500/10 border border-red-500/20 transition-colors hover:bg-red-500/20" onClick={()=>setShowSidebar(false)}>
          <SecondaryActionButton
            action={'New Request'}
            clickHandler={newChat} 
            disabled={disabled || activeConversation.conversationId.storage === null}
            icon={<img src={PencilSVG}/>}
          />
        </div>
        {/* <div className="border-2 border-red-600 rounded-xl"> */}
          <div className="relative">
            <SecondaryActionButton
              action={'Search Requests'}
              clickHandler={searchRequests}
              disabled={disabled}
              icon={<img src={SearchSVG}/>}
            />
            {showSearchNotice && (
              <div
                role="status"
                className="pointer-events-none absolute inset-y-1 left-10 right-2 z-10 flex items-center justify-center rounded-md bg-[#1F2128]/95 px-2 text-[10px] font-medium text-gray-400 dark:bg-[#0F1015]/95"
              >
                Coming soon
              </div>
            )}
          </div>
        {/* </div> */}
      </div>
      <div className="grow flex flex-col gap-3 overflow-hidden">
        <h1 className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-gray-400 border-b border-white/10 pb-2">
          Recent Requests
        </h1>
        <StoredConversations sidebarShown={showSidebar} setSidebarShown={setShowSidebar} />
      </div>
      <BottomFixedUserComponent showSlide={showSlide} setShowSlide={setShowSlide}/>
    </aside>
  )
}

export default Aside