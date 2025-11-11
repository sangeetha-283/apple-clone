import React from "react";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-gray-400 text-sm p-6 text-center">
      <p>© 2025 Apple Inc. All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-2 flex-wrap">
        <a href="#" className="hover:text-white">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Use</a>
        <a href="#" className="hover:text-white">Sales Policy</a>
        <a href="#" className="hover:text-white">Legal</a>
        <a href="#" className="hover:text-white">Site Map</a>
      </div>
    </footer>
  );
};

export default Footer;