// import * as React, { useState } from 'react';
import TextInputComponent from './TextInputComponent';
import { useChat } from '../../hooks/useChat.hooks';
import useInteraction from '../../hooks/useInteraction.hooks';

const TextInputContainer = () => {

  const { sendUserMessage } = useChat()
  const { disabled } = useInteraction()
  
  const handleSubmit = async (input: string) => await sendUserMessage(input) 

  return (
    <div className="flex flex-col justify-center items-center w-[75%] lg:w-[60%]">
      <TextInputComponent submit={handleSubmit} disabled={disabled}/>
      <div className='p-4 text-center dark:text-[#F2F2F4]'>
        sa_chat can make mistakes. Confirm all critical information.
      </div>
    </div>
  );
};

export default TextInputContainer;