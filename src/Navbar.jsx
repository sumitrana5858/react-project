import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <div className="flex items-center gap-2 text-xl font-bold">
        <span className="border-2 border-white px-2 py-1 rounded">D</span>
        DESIGN.COM
      </div>

      {/* Menu */}
      <ul className="hidden md:flex gap-8 text-sm">
        <li className="hover:text-gray-300 cursor-pointer">Logos ▾</li>
        <li className="hover:text-gray-300 cursor-pointer">Business Cards ▾</li>
        <li className="hover:text-gray-300 cursor-pointer">Social ▾</li>
        <li className="hover:text-gray-300 cursor-pointer">Websites ▾</li>
        <li className="hover:text-gray-300 cursor-pointer">More ▾</li>
        <li className="hover:text-gray-300 cursor-pointer">AI ▾</li>
      </ul>

      {/* Login Button */}
      <button className="bg-gray-800 px-4 py-2 rounded-md hover:bg-gray-700">
        Log in
      </button>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setOpen(!open)}>☰</button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-black flex flex-col items-center gap-4 py-4 md:hidden">
          <p>Logos</p>
          <p>Business Cards</p>
          <p>Social</p>
          <p>Websites</p>
          <p>More</p>
          <p>AI</p>
        </div>
      )}
    </nav>
  );
}