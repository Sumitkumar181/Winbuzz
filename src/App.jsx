import { Outlet } from "react-router-dom"

import ScrollToTop from "./components/common/ScrollToTop"
import Navbar from "./components/common/Navbar"



function App() {
 

  return (
    <>
      <ScrollToTop/>
      <div>
        <Navbar/>
        <Outlet/>
      </div>
    </>
  )
}

export default App
