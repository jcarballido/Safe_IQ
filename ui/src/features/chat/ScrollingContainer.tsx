// import { useMessageStore } from '../../stores/message.store';
import { useLayoutEffect, useRef } from 'react';
import UserMessage from './UserMessage';
import AssistantMessage from './AssistantMessage';
import AssistantMessageSkeleton from './AssistantMessageSkeleton';
import useData from '../../hooks/useData.hooks';
import { useConversationStore } from '../../stores/conversation.store';


const ScrollingContainer = () => {

  const { activeConversation } = useData()
  const isAwaitingResponse = useConversationStore(state => state.isAwaitingResponse)
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

  const conversationKey = `${activeConversation.conversationId.storage ?? activeConversation.conversationId.temp}`
  const messageCount = activeConversation.messages.length

  // Keep the newest message (and the loading skeleton) in view whenever
  // the conversation, message count, or loading state changes.
  useLayoutEffect(() => {
    const container = scrollContainerRef.current
    if(!container) return

    container.scrollTop = container.scrollHeight
  }, [conversationKey, messageCount, isAwaitingResponse])

  return (
    <div ref={scrollContainerRef} className={`flex flex-col h-full max-h-full items-center w-full gap-2 p-2 bg-transparent grow overflow-x-hidden overflow-y-auto overscroll-x-none
    [scrollbar-width:thin]
    [scrollbar-color:theme(colors.gray.600)_transparent]
    [&::-webkit-scrollbar]:w-2
    [&::-webkit-scrollbar-track]:bg-transparent
    [&::-webkit-scrollbar-thumb]:bg-gray-600/70
    [&::-webkit-scrollbar-thumb]:rounded-full
    dark:[&::-webkit-scrollbar-thumb]:bg-gray-200/70
    dark:[scrollbar-color:theme(colors.gray.300)_transparent]
    `}>
      <div className='scrollbar-thumb-pink-500 scrollbar-track-violet-500 flex flex-col justify-start grow w-[75%] min-w-0 lg:w-[60%]'>
        {
          !activeConversation || activeConversation.messages?.length === 0 
          ? <div className=" grow  overflow-x-hidden flex justify-center items-center dark:text-[#F2F2F4]" 
            >
              Send a message below...
            </div>
          : <>
              {activeConversation.messages.map(msg => {
                return (
                  <div className="first:mt-10 "
                  >
                    {msg.role === "user" ? <UserMessage userMessage={msg} /> : <AssistantMessage assistantMessage={msg}/>}
                  </div>
                )
              })}
              {isAwaitingResponse && (
                <div>
                  <AssistantMessageSkeleton />
                </div>
              )}
            </>
        }
      </div>
    </div>
  )
}

// const ScrollingContainer = () => {

//   const {conversations, activeConversationId} = useData()
//   const sentinel = useConversationSentinel(conversations)

//   // console.log("CONVERSATIONS:")
//   // console.log(conversations)
//   // console.log("activeConversationId",activeConversationId)

//   return (
//     <div className={`flex flex-col h-full w-[70%] gap-2 p-2 bg-transparent`}>
//       <div className="grow overflow-y-auto overflow-x-hidden resize-none   
//       [&::-webkit-scrollbar]:w-1
//       [&::-webkit-scrollbar-track]:bg-transparent
//       [&::-webkit-scrollbar-thumb]:rounded-full
//       hover:[&::-webkit-scrollbar-thumb]:bg-black/40">
//         {
//           conversations.map(conv => {
//             if(conv.conversationId === activeConversationId){
//               return(
//                 <div className='flex flex-col w-full'>
//                   {
//                     conv.messages.map((mes: UserMessageType | AssistantMessageType) => {
//                       return mes.role === "user" 
//                         ? <UserMessage userMessage={mes}/> 
//                         : <AssistantMessage assistantMessage={mes} />
//                     })
//                   }
//                 </div>
//               )
//             }
//             return null
//           })
//         }
//         <div ref={sentinel}/>
//       </div>
//       <div className='w-full flex flex-col justify-center items-center '>
//         <InputForm />    
//       </div>
//     </div>
//   )
// };

export default ScrollingContainer;