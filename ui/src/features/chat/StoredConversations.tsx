import { useState } from "react"
import useData from "../../hooks/useData.hooks"
import useInteraction from "../../hooks/useInteraction.hooks"
import SecondaryActionButton from "../../shared/SecondaryActionButton"
import ConfirmModal from "../../shared/ConfirmModal"
import { useConversationStore } from "../../stores/conversation.store"
import TrashSVG from "../../assets/trash.svg"

const StoredConversations = ({sidebarShown, setSidebarShown}:{sidebarShown: boolean, setSidebarShown: React.Dispatch<React.SetStateAction<boolean>>}) => {
  const { storedConversations } = useData()
  const { setActiveConversation, activeConversation, deleteStoredConversation } = useConversationStore()
  const { disabled } = useInteraction()
  const [ deletingConversationId, setDeletingConversationId ] = useState<number | null>(null)
  const [ conversationToDelete, setConversationToDelete ] = useState<{ id: number, title: string } | null>(null)

  const isDeleting = deletingConversationId !== null

  // const handleClick = (conversationId: number) => {
  //   if(activeConversation.conversationId.storage === conversationId) return 
  //   setActiveConversation(conversationId)
  // }

  const handleClick = () => {
    if(!sidebarShown) return
    setSidebarShown(false)
  }

  const requestDelete = (event: React.MouseEvent<HTMLButtonElement>, conversationId: number) => {
    event.stopPropagation()
    if(isDeleting) return

    const conversation = storedConversations.find(conv => conv.conversationId.storage === conversationId)
    setConversationToDelete({
      id: conversationId,
      title: conversation?.title || "this request"
    })
  }

  const cancelDelete = () => {
    if(isDeleting) return
    setConversationToDelete(null)
  }

  const confirmDelete = async () => {
    if(!conversationToDelete || isDeleting) return

    setDeletingConversationId(conversationToDelete.id)
    try {
      await deleteStoredConversation(conversationToDelete.id)
    } catch (error) {
      console.log("ERROR DELETING STORED CONVERSATION:")
      console.log(error)
    } finally {
      setDeletingConversationId(null)
      setConversationToDelete(null)
    }
  }

  return(
    <div className={
      `
      flex flex-col gap-0.5 flex-1 min-w-0 overflow-scroll-y overflow-x-hidden
      [scrollbar-width:thin]
      [scrollbar-color:theme(colors.gray.600)_transparent]
      [&::-webkit-scrollbar]:w-2
      [&::-webkit-scrollbar-track]:bg-transparent
      [&::-webkit-scrollbar-thumb]:bg-gray-600/70
      [&::-webkit-scrollbar-thumb]:rounded-full
      dark:[&::-webkit-scrollbar-thumb]:bg-gray-200/70
      dark:[scrollbar-color:theme(colors.gray.300)_transparent]
      `
    }>
      {
        storedConversations.map(conv => (
          <div
            key={conv.conversationId.storage}
            className={`group flex items-center rounded-xl font-normal min-w-0 w-full hover:bg-[#2D3040]
            ${conv.conversationId.storage === activeConversation.conversationId.storage ? "bg-[#2D3040] dark:bg-[#2D3040]":""} `}
            onClick={()=>handleClick()}
          >
            <SecondaryActionButton 
              action={conv.title}
              clickHandler={()=>setActiveConversation(conv.conversationId.storage)}
              disabled={activeConversation.conversationId.storage === conv.conversationId.storage}
            />
            <button
              type="button"
              aria-label={`Delete ${conv.title || "request"}`}
              title="Delete request"
              onClick={(event)=>requestDelete(event, conv.conversationId.storage)}
              disabled={disabled || deletingConversationId === conv.conversationId.storage}
              className="flex flex-none items-center justify-center h-9 w-9 mr-1 rounded-lg text-red-300 transition opacity-60 hover:bg-red-500/20 hover:opacity-100 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-30 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            >
              <img src={TrashSVG} alt="" className={`h-4 w-4 ${deletingConversationId === conv.conversationId.storage ? "animate-pulse":""}`} />
            </button>
          </div>
        ))
      }
      <ConfirmModal
        open={conversationToDelete !== null}
        title="Delete request?"
        description={conversationToDelete ? `"${conversationToDelete.title}" will be permanently deleted. This cannot be undone.` : undefined}
        confirmLabel="Delete"
        confirmingLabel="Deleting..."
        isConfirming={isDeleting}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  )
}

export default StoredConversations
