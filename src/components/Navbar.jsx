import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="fixed top-0 right-0 left-0 bg-base-100  z-2 ">
      <div className="navbar justify-around  shadow-sm">
        <div className="">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li><Link to="/">Home</Link></li>
              {/* <li>
                  <a>Parent</a>
                  <ul className="p-2">
                    <li><a>Submenu 1</a></li>
                    <li><a>Submenu 2</a></li>
                  </ul>
                </li> */}
              <li><Link to="/menu" >Menu</Link></li>
              {/* <li><a>About</a></li>
              <li><a>Healthy</a></li>
              <li><a>Contact</a></li> */}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Ubuntu Kitchen</a>
        </div>
        <div className=" hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
             <li><Link to="/">Home</Link></li>
            <li><Link to="/menu" >Menu</Link></li>
            {/* <li><a>About</a></li>
            <li><a>Healthy</a></li>
            <li><a>Contact</a></li> */}
            <li><Link to="/backoffice" >backoffice</Link></li>
            {/* <li>
                <details>
                  <summary>Parent</summary>
                  <ul className="p-2">
                    <li><a>Submenu 1</a></li>
                    <li><a>Submenu 2</a></li>
                  </ul>
                </details>
              </li> */}

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar