import useData from "../../hooks/useData.hooks"
import SecondaryActionButton from "../../shared/SecondaryActionButton"
import { useConversationStore } from "../../stores/conversation.store"

const StoredConversations = ({sidebarShown, setSidebarShown}:{sidebarShown: boolean, setSidebarShown: React.Dispatch<React.SetStateAction<boolean>>}) => {
  const { storedConversations } = useData()
  const { setActiveConversation, activeConversation } = useConversationStore()

  // const handleClick = (conversationId: number) => {
  //   if(activeConversation.conversationId.storage === conversationId) return 
  //   setActiveConversation(conversationId)
  // }

  const handleClick = () => {
    if(!sidebarShown) return
    setSidebarShown(false)
  }

  return(
    <div className="flex flex-col gap-0.5 flex-1 min-w-0 overflow-hidden ">
      {
        storedConversations.map(conv => (
          <div className={`rounded-xl font-normal min-w-0 w-full hover:bg-[#2D3040]
          ${conv.conversationId.storage === activeConversation.conversationId.storage ? "bg-[#2D3040] dark:bg-[#2D3040]":""} `}
          onClick={()=>handleClick()}
          >
            <SecondaryActionButton 
              action={conv.title}
              clickHandler={()=>setActiveConversation(conv.conversationId.storage)}
              disabled={activeConversation.conversationId.storage === conv.conversationId.storage}
            />
          </div>
        ))
      }
    </div>
  )
}

export default StoredConversations