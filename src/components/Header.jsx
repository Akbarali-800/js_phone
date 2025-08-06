import React from 'react';
import Logo from '../assets/Logo Vector.png';
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from 'react-router-dom';
import '../App.css';


const Header = () => {
  return (
    <nav className="navbar sticky top-0 z-50 bg-white shadow-sm px-4">
      {/* Logo */}
      <div className="flex-1">
        <Link className="btn_nav " to="/">
          <p className='font-bold size-[40px] text-black'>cyber</p>
        </Link>
      </div>

      {/* Burger menu (small screens) */}
      <div className="dropdown dropdown-end lg:hidden">
        <label tabIndex={0} className="btn btn-ghost" aria-label="Open menu">
          <GiHamburgerMenu className='text-black' size={20} />
        </label>
        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">Cart </Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/blog">Blog</Link></li>
        </ul>
      </div>

      {/* Right-side menu (large screens) */}
      <div className="flex-none hidden lg:flex items-center gap-4">
        {/* Navigation links */}
        <ul className="menu menu-horizontal px-1 text-black">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">Cart </Link></li>
          <li><Link to="/contact">Shop</Link></li>
          <li><Link to="/blog">Blog</Link></li>
        </ul>

        {/* Search bar */}
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Search"
            className="input input-bordered w-36 md:w-auto"
          />
        </form>

        {/* User avatar menu */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            aria-label="User menu"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="User"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <Link to="/profile" className="justify-between">
                Profile
                <span className="badge">New</span>
              </Link>
            </li>
            <li><Link to="/settings">Settings</Link></li>
            <li><Link to="/logout">Logout</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
