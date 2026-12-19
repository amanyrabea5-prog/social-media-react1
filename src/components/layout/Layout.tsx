import { Outlet } from "react-router-dom";

import { NavbarCom } from "./NavbarCom";


export default function Layout() {
  return (
    <div>
        <NavbarCom></NavbarCom>
        <div className="container">
          <Outlet/>
        </div>
      
    </div>
  )
}
