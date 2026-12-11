import { useEffect, useRef, type MouseEventHandler } from 'react';
import LogoutSVG from '../../assets/logout.svg'
import { supabase } from '../../supabase/client';
import { useAuthStore } from '../../stores/auth.store';
import ThemeToggle from '../sidebar/ThemeToggle';

interface BottomFixedUserComponentProps {
  style?: React.CSSProperties;
  showSlide: boolean,
  setShowSlide: React.Dispatch<React.SetStateAction<boolean>>
}

const BottomFixedUserComponent = ({ style, showSlide, setShowSlide }: BottomFixedUserComponentProps) => {
  const { authStatus } = useAuthStore()
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if(!showSlide) return

    const handlePointerDown = (event: PointerEvent) => {
      const container = containerRef.current
      if(!container) return
      if(event.target instanceof Node && !container.contains(event.target)){
        setShowSlide(false)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [showSlide, setShowSlide])

  const handleSignOut: MouseEventHandler = async (e) => {
    e.preventDefault()
    setShowSlide(false)
    const {error} = await supabase.auth.signOut()
    if(error){
      console.log("ERROR DURING SIGN OUT")
      console.log(error)
    }
  }

  // useEffect(() => {
  //   if(!showSlide) return
  //   document.addEventListener("mousedown",() => setShowSlide(false))
  //   return document.removeEventListener("mousedown",() => setShowSlide(false))
  // },[showSlide])

  const id = authStatus.user?.email!.replace(/(@gmail.com)/,"")
  const firstLetter = id?.charAt(0).toUpperCase()

  return (
    <div ref={containerRef} className="justify-start items-center gap-1 relative" style={style}>
      <div className={`w-full p-2 bg-[#2D3040] rounded-xl absolute flex flex-col gap-2 -translate-y-full origin-bottom transition duration-150 ease-in ${showSlide ? "scale-y-100":"scale-y-0"} `} >
        <button className='flex w-full bg-[#0F1015]/20 px-2 py-1 rounded-xl hover:bg-[#0F1015]/40' onClick={handleSignOut}>
          <img src={LogoutSVG} className={`transition delay-150 ease-in ${showSlide ? "text-white":"text-transparent"}`}/>
          <div className={` transition delay-150 ease-in ${showSlide ? "text-white":"text-transparent"} font-semibold`}>Sign Out</div>
        </button>
        Appearance:
        {/* <button className={`flex justify-start font-semibold transition delay-150 ease-in ${showSlide ? "text-white":"text-transparent"}`} onClick={switchTheme}> */}
          <ThemeToggle />
        {/* </button> */}
      </div>
      <div className='flex gap-2 rounded-xl items-center w-full transition duration-150 ease-in hover:bg-[#3D3D3D]/90 dark:hover:bg-[#3D3D3D]/90 p-2 overflow-hidden h-full '> 
        {authStatus.user ? <div className='aspect-square h-8 rounded-full bg-blue-500 flex justify-center items-center font-extrabold text-xl '>
          {firstLetter}
        </div> : null}  
        <div className={`whitespace-nowrap flex items-center justify-start p-2`} onClick={()=>setShowSlide(!showSlide)}>
          {id}
        </div>
      </div>
    </div>
  );
};

export default BottomFixedUserComponent;