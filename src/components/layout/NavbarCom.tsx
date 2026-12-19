
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
} from "flowbite-react";

import { NavLink, Link, useNavigate } from "react-router-dom";
import routeImage from "../../assets/route.png";

import {
  IoHomeOutline,
  IoPersonOutline,
  IoNotificationsOutline,
} from "react-icons/io5";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";

export function NavbarCom() {
  const context = useContext(authContext)
  if (!context)
    throw new Error;
  const { user, setLogin, setUser } = context;
  // console.log(user);

  const navigate = useNavigate()
  // logOut
  function LogOut() {
    localStorage.removeItem('userToken')
    localStorage.removeItem('userData')
    setLogin(null)
    setUser(null)
    navigate()
  }
  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold transition-all duration-200 ${isActive
      ? "text-blue-600"
      : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
    }`;

  return (
    <Navbar fluid className=" bg-white! px-4 py-1 shadow-sm md:px-8 lg:px-16 xl:px-24">

      <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between gap-4">

        {/* Logo and Brand */}
        <NavbarBrand href="/feed" className="shrink-0 gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-800 text-xs font-bold text-white">
            <img className="rounded-2xl w-full" src={routeImage} alt="Route" />
          </div>

          <span className="whitespace-nowrap text-xl font-bold text-gray-900">
            Route Posts
          </span>

        </NavbarBrand>

        {/* Navigation Links */}
        <div className="order-3 w-full md:order-none md:w-auto">

          <div className="rounded-2xl border border-gray-200 bg-white px-2 py-1 md:rounded-full md:px-3">

            <NavbarCollapse>

              <NavLink to="/feed" className={navLinkStyle}>
                <IoHomeOutline size={23} />
                <span>Feed</span>
              </NavLink>

              <NavLink to="/profile" className={navLinkStyle}>
                <IoPersonOutline size={23} />
                <span>Profile</span>
              </NavLink>

              <NavLink to="/notification" className={navLinkStyle}>
                <IoNotificationsOutline size={23} />
                <span>Notifications</span>
              </NavLink>

            </NavbarCollapse>

          </div>

        </div>

        {/* User Dropdown */}
        <div className="flex shrink-0 items-center gap-2 md:gap-3">

          <Dropdown
            arrowIcon={false}
            inline
            label={
              <div className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 px-2 py-2 transition hover:bg-gray-50 md:px-3">

                {/* <Avatar
                  alt="User"
                  img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                  rounded
                  size="sm"
                /> */}
                <img src={user.photo} className="rounded w-7" alt="" />

                <span className="hidden font-medium text-gray-800 sm:block">
                  {user?.name}
                </span>

                <span className="text-gray-500">
                  ☰
                </span>

              </div>
            }
          >

            <DropdownHeader>
              <span className="block text-sm font-semibold">
                {user?.name}
              </span>

              <span className="block truncate text-sm text-gray-200">
                {user?.email}
              </span>
            </DropdownHeader>

            <DropdownItem>
              <Link to="/profile" className="w-full">
                Profile
              </Link>
            </DropdownItem>

            <DropdownDivider />

            <DropdownItem onClick={LogOut}>
              Log Out
            </DropdownItem>
            <DropdownItem >
              <NavLink
                to="/change-password"
                className="rounded-lg px-1 py-2 text-sm font-semibold text-gray-100 "
              >
                Change password
              </NavLink>
            </DropdownItem>


          </Dropdown>

          <NavbarToggle />

        </div>

      </div>

    </Navbar>
  );
}
