import ScrollingContainer from "./ScrollingContainer"
import InputForm from './InputForm';
import MenuSVG from "../../assets/menu-hamburger.svg"
import DarkMenuSVG from "../../assets/menu-hamburger-dark.svg"
import { useThemeStore } from "../../stores/theme.store";

const MainContainer = ({state}:{state:{showSidebar: boolean, setShowSidebar: React.Dispatch<React.SetStateAction<boolean>>}}) => {

  const {setShowSidebar} = state
  const { theme } = useThemeStore()
  return (
    <main className={`flex flex-col justify-start items-center bg-[#FAFAFA] dark:bg-[#15161C] grow overflow-hidden`}>
      <div className={`sm:hidden py-4 absolute left-2`} onClick={() => {
        console.log("TEST")
        setShowSidebar(true)}}>
        {
          theme === "dark"
          ? <img src={MenuSVG} className="max-h-8" />
          : <img src={DarkMenuSVG} className="max-h-8 "/>
        }
      </div>
      <div className={`w-full  flex flex-col items-center  grow overflow-hidden  
      `}>
        <ScrollingContainer/>
        <div className='flex flex-col justify-center items-center w-full'>
          <InputForm />    
        </div>
      </div>
    </main>
  )
}
export default MainContainer