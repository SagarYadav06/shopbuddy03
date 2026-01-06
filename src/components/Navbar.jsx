import React, { useState } from "react";
import { ShoppingBag, Heart, User, Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navbar = [
    {
      label: "Home",
      link: "/",
    },
    {
      label: "About",
      link: "/about",
    },
    {
      label: "Blog",
      link: "/blog",
    },
    {
      label: "Contact",
      link: "/contact",
    },
  ];
  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4 ">
            <button onClick={() => setOpen(!open)}>
              <Menu size={25} className="cursor-pointer" />
            </button>
            <Link to={"/"}>
              <div className="text-2xl font-bold tracking-wide">MOLLEE</div>
            </Link>
          </div>

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navbar.map((item, index) => (
              <Link to={item.link} key={index}>
                <li className="cursor-pointer text-gray-600 hover:text-black">
                  {item.label}
                </li>
              </Link>
            ))}
          </ul>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-6">
            <Search className="w-5 h-5 cursor-pointer hover:text-black text-gray-600" />
            <User className="w-5 h-5 cursor-pointer hover:text-black text-gray-600" />
            <Heart className="w-5 h-5 cursor-pointer hover:text-black text-gray-600" />
            <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-black text-gray-600" />
          </div>

          {/* Mobile Button */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col gap-4 px-6 py-4 text-sm font-medium">
            <li className="border-b pb-2">Home</li>
            <li className="border-b pb-2">Blog</li>
            <li className="border-b pb-2">About</li>
            <li className="border-b pb-2">Contact</li>

            {/* Mobile Icons */}
            <div className="flex gap-6 pt-4">
              <Search className="w-5 h-5" />
              <User className="w-5 h-5" />
              <Heart className="w-5 h-5" />
              <ShoppingBag className="w-5 h-5" />
            </div>
          </ul>
        </div>
      )}

      {open && (
        <div className="h-screen w-full bg-black/70 absolute top-0">
          <div className="h-screen w-76 bg-green-600 absolute top-0">
            <div className="absolute top-5 right-5">
              <button onClick={() => setOpen(false)}>

              <X size={25} className="cursor-pointer" />
              </button>
            </div>

            <div>
              <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
                {navbar.map((item, index) => (
                  <Link to={item.link} key={index}>
                    <li className="cursor-pointer text-gray-600 hover:text-black">
                      {item.label}
                    </li>
                  </Link>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
