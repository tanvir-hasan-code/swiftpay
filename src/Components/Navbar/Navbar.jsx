import React, { use } from "react";
import NavbarOption from "./NavbarOption";
import { Link } from "react-router";
import logo from "../../assets/logo.png";
import { AuthContext } from "../../firebaseAuth/AuthContext";

const Navbar = () => {
  const { user, logOut, balance } = use(AuthContext);
  const photo = user?.photoURL || 'https://bauerglobalbrigades.wordpress.com/wp-content/uploads/2018/10/no-photo7.png'

  return (
    <div className="navbar bg-base-100 shadow-sm pr-3 lg:px-5">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <NavbarOption />
          </ul>
        </div>
        <div className="flex items-center">
          <img
            className="w-8 md:w-9 lg:w-10 rounded-full"
            src={logo}
            alt="Logo-Image"
          />
          <a className="btn btn-ghost text-xl md:text-2xl text-green-500 font-bold">
            SwiftPay
          </a>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <NavbarOption />
        </ul>
      </div>
      <div className="navbar-end ">
        {user ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button">
              <div className="avatar avatar-online">
                <div className="ring-primary ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
                  <img src={photo} alt="No-Photo"/>
                </div>
              </div>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <p className="text-md md:text-lg">Balance: <span className="font-bold">{balance} $</span></p>
              </li>
              <li>
              <button onClick={()=>{logOut()}} className="btn btn-warning">SignOut</button>
              </li>
            </ul>
          </div>
        ) : (
          <span className="flex gap-1 md:gap-2 items-center">
            <Link className="btn bg-green-500 text-white btn-sm md:btn-md" to={"/register"}>
              Register
            </Link>
            <Link className="btn bg-green-500 text-white btn-sm md:btn-md" to={"/login"}>
              Login
            </Link>
          </span>
        )}
      </div>
    </div>
  );
};

export default Navbar;
