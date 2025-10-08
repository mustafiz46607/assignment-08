import React from 'react';
import gitIcon from "../../assets/githubIcon.png";
import logo from "../../assets/logo.png"
const Navbar = () => {
     const links =<>
            <li className='m-2 text-[#000000e6] text-sm font-semibold bg-[var(--Linear,_linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%))] bg-clip-text '>Home</li>
            <li className='m-2 text-[#000000e6] text-sm font-semibold'>Apps</li>
            <li className='m-2 text-[#000000e6] text-sm font-semibold'>Instalation</li>
        </>
    return (
       
        <div className="navbar bg-base-100 shadow-sm max-w-[1240px] mx-auto">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl bg-[var(--Linear,_linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%))]"><img className='w-[40px]' src={logo} alt="" />HERO.IO</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]"> <img src={gitIcon} alt="" /> Contribute</a>
  </div>
</div>
    );
};

export default Navbar;