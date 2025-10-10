import React from 'react';
import gitIcon from "../../assets/githubIcon.png";
import logo from "../../assets/logo.png";
import { NavLink } from 'react-router';

const Navbar = () => {
  const links = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `m-2 text-sm font-semibold ${
            isActive
              ? 'bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent border-b-2 border-[#632ee3]'
              : 'text-[#000000e6] '
          }`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/Apps"
        className={({ isActive }) =>
          `m-2 text-sm font-semibold ${
            isActive
              ? 'bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent border-b-2 border-[#632ee3]'
              : 'text-[#000000e6]'
          }`
        }
      >
        Apps
      </NavLink>

      <NavLink
        to="/Installation"
        className={({ isActive }) =>
          `m-2 text-sm font-semibold ${
            isActive
              ? 'bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent border-b-2 border-[#632ee3]'
              : 'text-[#000000e6]'
          }`
        }
      >
        Installation
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm max-w-[1240px] mx-auto">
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <NavLink
          to="/"
          className="btn btn-ghost text-xl bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent"
        >
          <img className="w-[40px]" src={logo} alt="" /> HERO.IO
        </NavLink>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end">
        <a
          href="https://github.com/mustafiz46607"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] text-white flex items-center gap-2"
        >
          <img src={gitIcon} alt="" className="w-5 h-5" /> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
