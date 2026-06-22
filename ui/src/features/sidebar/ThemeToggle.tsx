import { useThemeStore } from "../../stores/theme.store"
import moon_dark from "../../assets/moon_dark.svg"
import moon_light from "../../assets/moon_light.svg"
import light_dark from "../../assets/light_dark.svg"
import light_light from "../../assets/light_light.svg"

const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeStore()
  
  // const handleToggle = () => {
  //   if(languageLabel && languageLabel === lang) return
  //   else if(languageLabel && languageLabel !== lang) setLang(languageLabel)
  //   else {
  //     if(lang === 'es') setLang('en')
  //     if(lang === 'en') setLang('es')
  //   }
  // }

  const handleToggle = (buttonTheme: string) => {
    if(buttonTheme === theme) return
    else toggleTheme()
  }

  return(
    <div className="w-full flex justify-evenly items-center gap-6 px-2 rounded-xl transition duration-150 linear bg-[#0F1015]/20 relative">
      <div className={`w-14 aspect-square ${theme === "dark" ? "opacity-30":"opacity-100"}`} onClick={() => handleToggle("light")}>
        <div className={`w-full py-2 px-4 rounded-xl flex flex-col items-center ${theme === "dark" ? "hover:bg-[#0F1015]/90":""}`}>
          {theme === "dark" ? <img className="" src={light_light} />:<img className="" src={light_dark} />}
          Light
        </div>
      </div>
      <div className={`w-14 aspect-square  ${theme === "dark" ? "opacity-100":"opacity-30"}`} onClick={() => handleToggle("dark")}>
        <div className={`w-full py-2 px-4 p-2 rounded-xl flex flex-col items-center ${theme !== "dark" ? "hover:bg-[#0F1015]/90":""}`}>
          {theme === "dark" ? <img src={moon_dark} />:<img src={moon_light} />}
          Dark
        </div>
      </div>
    </div>
  )
}

export default ThemeToggle



