import { useState } from "react";
import logo from "../assets/png/logo.png";
import { Menu, X } from "lucide-react"; // for hamburger icons

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full px-6 md:px-[159px] mt-6">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <img src={logo} alt="Logo" className="h-10" />

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex gap-8">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#product" className="active1">Product</a></li>
            <li><a href="#capacity" className="active1">Capacity</a></li>
            <li><a href="#security" className="active1">Security</a></li>
            <li><a href="#FAQs" className="active1">FAQs</a></li>
          </ul>
        </nav>

        {/* Desktop Button */}
        <button className="hidden md:block btn">Get early Access</button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-white shadow-lg rounded-xl p-4">
          <ul className="flex flex-col gap-4">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#product" className="active1">Product</a></li>
            <li><a href="#capacity" className="active1">Capacity</a></li>
            <li><a href="#security" className="active1">Security</a></li>
            <li><a href="#FAQs" className="active1">FAQs</a></li>
          </ul>
          <button className="mt-4 w-full btn">Get early Access</button>
        </div>
      )}
    </header>
  );
};

export default Header;
