import { useState } from "react"
import { Bars3Icon , XMarkIcon } from "@heroicons/react/16/solid"
import { nav } from "framer-motion/client"


type Props = {}

const Navbar = (props: Props) => {
  return (
    <nav className="app">
  {/* --- WHOLE NAV --- */}
  <div className="container fixed top-0 left-0 right-0 z-30 py-6">
    {/* --- INNER NAV ---*/}
    <div className="flex items-center justify-between mx-auto w-5/6 max-w-7xl">
      {/* --- LEFT SIDE --- */}
      <div className="flex items-center gap-16">
        <img src="/images/Logo.png" alt="Logo" />
      </div>
      {/* --- RIGHT SIDE --- */}
      <div className="flex items-center">
        <div className="flex items-center gap-8 text-sm">
          <p>Home</p>
          <p>Benefits</p>
          <p>Our Classes</p>
          <p>Contact</p>
        </div>

        <div className="flex justify-between items-center gap-4 ml-20">
          <p>Sign In</p>
          <button>Become Member </button>
        </div>

      </div>
    </div>
  </div>
</nav>
  )
}

export default Navbar