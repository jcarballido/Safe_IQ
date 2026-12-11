import { useEffect, useRef, useState } from "react";
import SendSVG from "../../assets/send-up-svgrepo-com.svg"
import { colorMap } from "../../constants/colorTheme.constants";

interface TextInputComponentProps {

  submit: (message:string) => void,
  disabled: boolean
}

const TextInputComponent = ({ submit, disabled }: TextInputComponentProps) => {

  const [ input, setInput ] = useState("")
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null)
  useEffect(() => {
    autoResize()
  }, [input])

  // Focus the composer and insert the first character when the user starts
  // typing anywhere on the page (but not while another control/dialog is active).
  useEffect(() => {
    if(disabled) return

    const handleTyping = (event: KeyboardEvent) => {
      if(event.defaultPrevented || event.isComposing) return
      if(event.ctrlKey || event.metaKey || event.altKey) return
      // Only printable characters; ignore Enter, Tab, arrows, shortcuts, etc.
      if(event.key.length !== 1) return
      // Don't hijack typing inside another field or control.
      if(document.querySelector('[role="dialog"][aria-modal="true"]')) return

      const activeElement = document.activeElement
      if(activeElement instanceof HTMLElement){
        const isInteractive = activeElement.isContentEditable || Boolean(
          activeElement.closest("input, textarea, select, button, a[href], [role='button'], [role='textbox'], [role='dialog']")
        )
        if(isInteractive) return
      }

      event.preventDefault()
      textAreaRef.current?.focus()
      setInput(previous => previous + event.key)
    }

    document.addEventListener("keydown", handleTyping)
    return () => document.removeEventListener("keydown", handleTyping)
  }, [disabled])

  const autoResize = () => {
    const textAreaCurrent = textAreaRef.current
    if(!textAreaCurrent) {
      console.log("Text Area not registered to current.")
      return
    }
    textAreaCurrent.style.height = 'auto'
    textAreaCurrent.style.height = `${textAreaCurrent.scrollHeight}px`
  }

  const handleSubmit: React.SubmitEventHandler = (e) => {
    e.preventDefault()
    if(!input.trim()) return
    console.log("STRING SUBMITTED:")
    console.log(input)
    submit(input)
    setInput("")
  }

  return(
    <form onSubmit={handleSubmit} className="flex justify-center items-end p-2 gap-4 rounded-xl border-2 border-stone-400 focus-within:border-2 focus-within:border-[rgb(251,44,54)] transition duration-300  bg-stone-300 w-full">  
      <textarea
        className="flex flex-col p-2 min-h-11 max-h-64 grow outline-none resize-none   
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-thumb]:bg-white/20
          [&::-webkit-scrollbar-thumb]:rounded-full
          hover:[&::-webkit-scrollbar-thumb]:bg-white/40"
        ref={textAreaRef}
        rows={1}
        value={input}
        disabled={disabled}
        onChange={(e) =>{
          setInput(e.target.value)
        }}
        placeholder="Retrieve any secure storage info..."
      />
      <div className="flex flex-col justify-end">
        <button className={`text-white rounded-xl aspect-square transition duration-500 ${input === ''? 'bg-gray-600': colorMap.accent} flex justify-center items-center min-w-11`}  type="submit" disabled={input === '' || disabled}>
          <img className='min-w-4 max-w-6' src={SendSVG} />
        </button>
      </div>
    </form>
  )
};

export default TextInputComponent;