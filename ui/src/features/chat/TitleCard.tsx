import { colorMap } from "../../constants/colorTheme.constants"
import CloseSVG from "../../assets/close-circle.svg"
import brandingConstants from "../../constants/branding.constants"

const TitleCard = ({showSidebar, setShowSidebar, showSlide,setShowSlide}: {showSidebar: boolean, setShowSidebar: React.Dispatch<React.SetStateAction<boolean>>, showSlide: boolean, setShowSlide: React.Dispatch<React.SetStateAction<boolean>>}) => {
  
  const handleClose = () => {
    setShowSidebar(false)
    if(setShowSlide) setShowSlide(false)
  }

  return (
      <div className="flex flex-none gap-2 items-center overflow-hidden">
        <div className={`aspect-square ${colorMap.accent} min-w-12 sm:visible  `} />
        <div className="flex flex-col flex-none shrink">
          <div className="text-2xl font-brand shrink">
            {brandingConstants.name}
          </div>
          <div className="text-sm italic text-nowrap shrink ">
            A lookup assistant
          </div>
        </div>
        <div className={`top-2 right-2  sm:hidden grow flex justify-end items-center`} onClick={handleClose}>
          <img src={CloseSVG} className="p-2 max-h-10"/>
        </div>
      </div>
  )
}

export default TitleCard