import { useState } from "react";
import Sidebar from "./Sidebar";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={`w-full p-4 flex justify-between items-center
          md:relative sticky top-0 z-50 md:top-auto
          md:bg-transparent bg-white transition-all duration-300`}
      >
        {/* Title */}
        <h1 className="text-xl font-bold text-purple-600">Dashboard</h1>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          {/* Sidebar */}
          <Sidebar closeMenu={() => setMenuOpen(false)} />

          {/* Overlay to close sidebar */}
          <div className="flex-1" onClick={() => setMenuOpen(false)} />
        </div>
      )}
    </>
  );
}
