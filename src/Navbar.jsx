import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);





  return (
    <nav className="bg-green-700 text-white shadow sticky top-0 z-50">

      {/* NAVBAR CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-wide">
          HORIZON<span className="text-yellow-300"> INSTITUTE</span>
        </h1>

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li><Link to="/" className="hover:text-gray-200">Home</Link></li>
          <li><Link to="/about" className="hover:text-gray-200">About</Link></li>
          <li><Link to="/courses" className="hover:text-gray-200">Courses</Link></li>
          <li><Link to="/faculty" className="hover:text-gray-200">Faculty</Link></li>
          <li><Link to="/events" className="hover:text-gray-200">Events</Link></li>
          <li><Link to="/contact" className="hover:text-gray-200">Contact</Link></li>
          <li><Link to="/admin" className="hover:text-gray-200">Admin</Link></li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {open && (
        <div className="md:hidden bg-green-800 p-4 space-y-4 text-lg font-medium">
          <Link onClick={() => setOpen(false)} to="/" className="block">Home</Link>
          <Link onClick={() => setOpen(false)} to="/about" className="block">About</Link>
          <Link onClick={() => setOpen(false)} to="/courses" className="block">Courses</Link>
          <Link onClick={() => setOpen(false)} to="/faculty" className="block">Faculty</Link>
          <Link onClick={() => setOpen(false)} to="/events" className="block">Events</Link>
          <Link onClick={() => setOpen(false)} to="/contact" className="block">Contact</Link>
          <Link onClick={() => setOpen(false)} to="/admin" className="block">Admin</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
