interface SidebarProps {
  closeMenu?: () => void;
}

export default function Sidebar({ closeMenu }: SidebarProps) {
  return (
    <aside
      className={`w-64 bg-white shadow-lg p-6 transform transition-transform duration-300 ease-in-out
        ${closeMenu ? "translate-x-0" : "-translate-x-full md:translate-x-0"} 
        fixed md:static inset-y-0 left-0 z-50`}
    >
      {/* Brand */}
      <div className="mb-10">
        <h1 className="text-2xl font-extrabold text-gray-900">
          <span className="text-purple-600">Spark</span>onomy
        </h1>
      </div>

      {/* Nav Links */}
      <nav className="space-y-6 text-base font-medium">
        <a href="#" className="block text-purple-600 font-semibold">
          Dashboard
        </a>
        <a
          href="#"
          className="block text-gray-700 hover:text-purple-600 transition"
        >
          Invoices
        </a>
        <a
          href="#"
          className="block text-gray-700 hover:text-purple-600 transition"
        >
          Reports
        </a>
        <a
          href="#"
          className="block text-gray-700 hover:text-purple-600 transition"
        >
          Settings
        </a>
      </nav>

      {/* Close Button (only for mobile) */}
      {closeMenu && (
        <button
          onClick={closeMenu}
          className="mt-10 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition md:hidden"
        >
          Close
        </button>
      )}
    </aside>
  );
}
