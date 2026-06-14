import { colorMap } from "../../constants/colorTheme.constants"
import ScrollingContainer from "./ScrollingContainer"
import InputForm from './InputForm';


const MainContainer = () => {

  return (
    <main className={`h-full w-full flex justify-center ${colorMap.bgSecondary2} bg-stone-50 grow`}>
      <div className="h-full w-[55%] overflow-hidden flex flex-col items-center gap-6">
        <ScrollingContainer/>
        <div className='flex flex-col justify-center items-center w-full'>
          <InputForm />    
        </div>
      </div>
    </main>
  )
}
export default MainContainer