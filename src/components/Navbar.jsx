// import { useState } from "react";
// import { Menu, X } from "lucide-react"; // ✅ Now it will resolve correctly

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   return (
//     <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="text-xl font-bold text-gray-800">
//             NZHC • UMF • MGO
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex space-x-6">
//             <a href="#features" className="hover:text-blue-600">Features</a>
//             <a href="#checkbox" className="hover:text-blue-600">Checkbox</a>
//             <a href="#faq" className="hover:text-blue-600">FAQ</a>
//           </div>

//           {/* Mobile Hamburger Button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={toggleMenu}
//               className="text-gray-700 focus:outline-none"
//             >
//               {isOpen ? <X size={28} /> : <Menu size={28} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t border-gray-200">
//           <a href="#features" onClick={toggleMenu} className="block px-4 py-2 hover:bg-gray-100">
//             Features
//           </a>
//           <a href="#checkbox" onClick={toggleMenu} className="block px-4 py-2 hover:bg-gray-100">
//             Checkbox
//           </a>
//           <a href="#faq" onClick={toggleMenu} className="block px-4 py-2 hover:bg-gray-100">
//             FAQ
//           </a>
//         </div>
//       )}
//     </nav>
//   );
// }



import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Features", href: "#features" },
    { name: "Checkbox", href: "#checkbox" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href="#hero" className="text-xl font-bold text-indigo-600">
          DataVinci
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 hover:text-indigo-600"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 border-b text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
