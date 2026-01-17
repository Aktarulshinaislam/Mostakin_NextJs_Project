import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { FiX } from "react-icons/fi";
import { Link } from "react-router";
 
const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="text-3xl font-bold text-blue-500">
            Mtrip
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 font-medium">
            <Link to="/">Home</Link>
            <Link to="/ticket">Ticket</Link>
            <Link to="/activity">Activity</Link>
            <Link to="/explore">Explore</Link>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex gap-4">
            <button className="border px-6 py-2 rounded-3xl text-blue-500">
              Sign In
            </button>
            <button className="bg-blue-500 px-6 py-2 rounded-3xl text-white">
              Sign Up
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden text-3xl">
            <button onClick={() => setOpen(!open)}>
              {open ? <FiX /> : <IoMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-white px-6 pb-4 space-y-3 font-medium shadow-md">
            <Link to="/" onClick={() => setOpen(false)} className="block">Home</Link>
            <Link to="/ticket" onClick={() => setOpen(false)} className="block">Ticket</Link>
            <Link to="/activity" onClick={() => setOpen(false)} className="block">Activity</Link>
            <Link to="/explore" onClick={() => setOpen(false)} className="block">Explore</Link>

            <div className="flex gap-3 pt-3">
              <button className="border px-5 py-2 rounded-3xl text-blue-500">
                Sign In
              </button>
              <button className="bg-blue-500 px-5 py-2 rounded-3xl text-white">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Page content spacing */}
      <div className="pt-16"></div>
    </>
  );
};

export default Navbar;
