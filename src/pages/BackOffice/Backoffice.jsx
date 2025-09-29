import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar"
import { GetMenuList } from "../../controllers/GetMenuList"
import Menuadd from "./components/Menuadd"
import MenuList from "./components/MenuList"

const Backoffice = () => {

  const [list, setlist] = useState([])

  useEffect(() => { GetMenuList(setlist) }

  )
  return (
    <>

      <Navbar />
      <div className="mt-[64px] ">
        <div className=" items-center flex justify-center bg-base-200 min-h-screen">
          <div className="hero-content  flex-col shrink-0 shadow-2xl">

            <Menuadd listMenu={list} setlistMenu={setlist} />
            <MenuList listMenu={list} />
          </div>
        </div>

      </div>

    </>
  )
}

export default Backoffice