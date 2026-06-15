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
import type { MouseEventHandler } from "react"
import { useThemeStore } from "../../stores/theme.store"

const Aside = () => {

  // const setActiveConversation  = useMessageStore(s => s.setActiveConversation)
  const { setActiveConversation, activeConversation } = useConversationStore()
  const { disabled } = useInteraction()
  const {toggleTheme} = useThemeStore()

  const newChat = () => {
    console.log("NEW CHAT STARTED")
    setActiveConversation()
  }
  
  return(
    <aside className={`h-full bg-[#1F2128] dark:bg-[#0F1015]  flex flex-col gap-4 text-white p-2 w-content max-w-[10%] overflow-hidden`}>
      <TitleCard />
      <div className="flex flex-col gap-2 justify-start font-medium ">
        <div className="border-2 border-red-600 rounded-xl">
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
        <StoredConversations />
      </div>
      <BottomFixedUserComponent />
    </aside>
  )
}

export default Aside