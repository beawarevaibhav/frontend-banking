import { useState } from "react";
import { Menu, X } from "lucide-react";


function Header() {
      const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full shadow-md bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left - Logo */}
        <div className="text-2xl font-bold text-blue-900 cursor-pointer">
          VedBank
        </div>

        {/* Center - Navigation Links */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#" className="hover:text-blue-600 transition">About</a>
          <a href="#" className="hover:text-blue-600 transition">Services</a>
          <a href="#" className="hover:text-blue-600 transition">Contact</a>
          <a href="#" className="hover:text-blue-600 transition">Support</a>
        </nav>

        {/* Right - Buttons */}
        <div className="flex space-x-4">
          <button className="px-4 py-2 border border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition">
            Login
          </button>

          <button className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-700 transition">
            Register
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-4 shadow-lg">
          <a href="#" className="block hover:text-blue-600">Home</a>
          <a href="#" className="block hover:text-blue-600">About</a>
          <a href="#" className="block hover:text-blue-600">Services</a>
          <a href="#" className="block hover:text-blue-600">Contact</a>
          <a href="#" className="block hover:text-blue-600">Support</a>

          <hr />

          <button className="w-full px-4 py-2 border border-blue-900 text-blue-900 rounded-lg">
            Login
          </button>

          <button className="w-full px-4 py-2 bg-blue-900 text-white rounded-lg">
            Register
          </button>
        </div>
      )}
      
    </header>
  );
}

export default Header;