import { colorMap } from "../../constants/colorTheme.constants"

const TitleCard = () => {
  return (
    <div className="flex gap-2 items-center">
      <div className={`aspect-square ${colorMap.accent} min-w-12.5`} />
      <div className="flex flex-col ">
        <div className="text-2xl font-brand">
          sa_chat
        </div>
        <div className="text-sm italic text-nowrap ">
          A lookup assistant
        </div>
      </div>
    </div>
  )
}

export default TitleCard