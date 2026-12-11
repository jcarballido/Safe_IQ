// import * as React, { useState } from 'react';
import TextInputComponent from './TextInputComponent';
import { useChat } from '../../hooks/useChat.hooks';
import useInteraction from '../../hooks/useInteraction.hooks';
import brandingConstants from '../../constants/branding.constants';
import { useConversationStore } from '../../stores/conversation.store';

const TextInputContainer = () => {

  const { sendUserMessage } = useChat()
  const { disabled } = useInteraction()
  const isAwaitingResponse = useConversationStore(state => state.isAwaitingResponse)
  
  const handleSubmit = async (input: string) => await sendUserMessage(input) 

  return (
    <div className="flex flex-col justify-center items-center w-[75%] lg:w-[60%]">
      <TextInputComponent submit={handleSubmit} disabled={disabled || isAwaitingResponse}/>
      <div className='p-4 text-center dark:text-[#F2F2F4]'>
        {brandingConstants.name} can make mistakes. Confirm all critical information.
      </div>
    </div>
  );
};

export default TextInputContainer;