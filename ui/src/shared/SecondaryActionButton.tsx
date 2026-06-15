import type { MouseEventHandler, ReactNode } from "react"

const SecondaryActionButton = ({action,clickHandler, disabled,icon }:{action: string, clickHandler: MouseEventHandler<HTMLButtonElement>,disabled:boolean,icon?: ReactNode}) => {
  return(
    <button className={`transition duration-100 ease-linear rounded-xl hover:bg-[#2D3040] flex justify-start min-h-11 py-2 px-2 whitespace-nowrap gap-2 w-full`} onClick={clickHandler} disabled={disabled}>
        {icon && <div className="flex items-center ">{ icon }</div>}
        <div className="flex items-center ">{ action }</div>
    </button>
  )
}

export default SecondaryActionButton
