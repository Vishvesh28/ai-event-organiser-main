import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-800/50 py-8 px-6 max-w-7xl mx-auto flex items-center justify-center">
      <div className="text-sm text-gray-400">
        © {new Date().getFullYear()} Spott. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
