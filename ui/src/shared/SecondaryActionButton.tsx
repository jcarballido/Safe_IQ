import type { MouseEventHandler, ReactNode } from "react"

const SecondaryActionButton = ({action,clickHandler, disabled,icon }:{action: string, clickHandler: MouseEventHandler<HTMLButtonElement>,disabled:boolean,icon?: ReactNode}) => {
  return(
    <button className={`transition duration-100 ease-linear rounded-xl  flex flex-1 justify-start min-h-11 py-2 px-2 whitespace-nowrap gap-2 min-w-0 w-full bg-gradient-to-r from-white from-0% via-white via-90% to-transparent to-100% bg-clip-text text-transparent hover:bg-[#2D3040]`} onClick={clickHandler} disabled={disabled}>
        {icon && <div className="flex items-center ">{ icon }</div>}
        <div className="flex items-center min-w-0 truncate text-ellipsis">{ action }</div>
    </button>
  )
}

export default SecondaryActionButton
