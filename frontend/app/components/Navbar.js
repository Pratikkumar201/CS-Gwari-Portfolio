import React from "react";
import Image from "next/image";

function Navbar() {
  return (
    <nav className="navbar">
         <header className="bg-gray-800 shadow-sm">
        <div className="container mx-auto px-2 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Image
              src="/gwari.jpeg"
              alt="Chander Shekher Gwari"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <span className="text-blue-100 font-bold text-3xl">Chander Shekher Gwari</span>
          </div>

          <nav className="space-x-6 hidden md:block flex-wrap: wrap">
            <a href="/" className="text-gray-100 hover:text-blue-600">Home</a>
            <a href="/about" className="text-gray-100 hover:text-blue-600" target='_blank'>About</a>
            <a href="/skills" className="text-gray-100 hover:text-blue-600" target='_blank'>Skills</a>
            <a href="/education" className="text-gray-100 hover:text-blue-600" target='_blank'>Education</a>
            <a href="/experience" className="text-gray-100 hover:text-blue-600" target='_blank'>Experience</a>
            <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" target='_blank'>Contact</a>
          </nav>
        </div>
      </header>
    </nav>
  );
}

export default Navbar;
