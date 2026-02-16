


import { useEffect, useState } from "react"
import { NavLink, Link, useLocation } from "react-router-dom"
import { aboutDropdown, exploreDropdown, resourcesDropdown } from "./Helper"
import CommonBtn from "./CommonBtn"
import CommonDropdown from "./CommonDropdown"
import { headerConfig, navSets } from "../../config/headerConfig"
import logoIcon from "../../assets/images/svg/Logo-mark.svg"
import BlackLogoIcon from "../../assets/images/svg/black-text-logo.svg"

const getHeaderVariant = (pathname) => {
  const match = headerConfig.find(cfg => cfg.paths.includes(pathname))
  return match?.variant || "home"
}

const Header = () => {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)


  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto"
  }, [open])

  const variant = getHeaderVariant(pathname) || "home"

  const nav = variant === "home" ? "home" : "main"

  const navLinks = navSets[nav] || []

  const styles = {
    home: {
      header: "bg-transparent",
      navText: "text-[#F6F6F6]",
      logo: logoIcon,
      hamburger: "bg-[#F6F6F6]",
      activeText: "text-white",
      btnText: "Login",
    },
    blogs: {
      header: "bg-transparent",
      navText: "text-white/90",
      logo: logoIcon,
      hamburger: "bg-white",
      activeText: "text-white",
      btnText: "Login",
    },
    configurator: {
      header: "bg-white",
      navText: "text-black",
      logo: BlackLogoIcon,
      hamburger: "bg-black",
      activeText: "text-white",
      btnText: "Member Login",
    },
  }

  const currentStyle = styles[variant] || styles.home

  const getDropdownData = (key) => {
    if (key === "about") return aboutDropdown
    if (key === "resources") return resourcesDropdown
    if (key === "explore") return exploreDropdown
    return []
  }

  return (
    <>
      <header className={`w-full relative z-50 py-5 xl:py-8 ${currentStyle.header}`}>
        <div className="2xl:max-w-444 mx-auto px-5 xl:py-6 flex items-center justify-between">

          {/* Logo */}
          <Link to="/">
            <img className="w-37.5 xl:w-[241.6px]" src={currentStyle.logo} alt="logo" />
          </Link>

          {/* Desktop Nav */}
          <nav className={`hidden lg:flex items-center gap-5 xl:gap-8 text-sm font-medium ${currentStyle.navText}`}>
            {navLinks.map((item) =>
              item.type === "dropdown" ? (
                <CommonDropdown
                  key={item.name}
                  label={item.name}
                  items={getDropdownData(item.key)}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              ) : (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-current after:transition-all hover:after:w-full capitalize ${isActive ? "after:w-full" : ""
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              )
            )}
          </nav>

          {/* Right */}
          <div className="flex gap-4 items-center">
            <CommonBtn label={currentStyle.btnText} to="/login" className="rounded-lg py-3" />

            <div
              onClick={() => setOpen(!open)}
              className="lg:hidden relative w-6 h-6 flex flex-col items-center justify-center"
            >
              <span className={`absolute w-6 h-0.5 ${currentStyle.hamburger} transition-all ${open ? "rotate-45 translate-y-0" : "-translate-y-2"}`} />
              <span className={`absolute w-6 h-0.5 ${currentStyle.hamburger} transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`absolute w-6 h-0.5 ${currentStyle.hamburger} transition-all ${open ? "-rotate-45 translate-y-0" : "translate-y-2"}`} />
            </div>
          </div>
          
                  
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden bg-white transition-all duration-300 ${open ? "max-h-screen py-6" : "max-h-0 overflow-hidden"} mt-5`}>
          <nav className="flex flex-col px-6 gap-4">
            {navLinks.map((item) =>
              item.type === "dropdown" ? (
                <CommonDropdown
                  key={item.name}
                  label={item.name}
                  items={getDropdownData(item.key)}
                  mobile
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  closeMobileMenu={() => {
                    setOpen(false)
                    setActiveDropdown(null)
                  }}
                />
              ) : (
                <NavLink key={item.name} to={item.path} onClick={() => setOpen(false)} className={'capitalize'}>
                  {item.name}
                </NavLink>
              )
            )}
          </nav>
        </div>
      </header>

      {open && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setOpen(false)} />}
    </>
  )
}

export default Header
