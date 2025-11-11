import React from "react";

const Nav = () => {
  const links = [
    "Store", "Mac", "iPad", "iPhone", "Watch", "AirPods",
    "TV & Home", "Entertainment", "Accessories", "Support"
  ];

  return (
    <nav className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-6">
            <img src="/images/apple-logo.png" alt="Apple" className="w-6 h-6 cursor-pointer" />
            <ul className="hidden md:flex gap-6 text-sm items-center">
              {links.map((link, i) => (
                <li key={i} className="cursor-pointer hover:text-gray-400">{link}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2">Menu</button>
            <img src="/images/search-icon.png" alt="Search" className="w-5 h-5 cursor-pointer" />
            <img src="/images/bag-icon.png" alt="Bag" className="w-5 h-5 cursor-pointer" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;