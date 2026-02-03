import { PlusIcon } from "lucide-react";
import React from "react";

function Navbar() {
  return (
    <div>
      <header className="bg-red border-b border-gray-200">
        <div className="flex flex-wrap items-center justify-between mx-auto p-4">
          <span className="self-center text-xl font-semibold whitespace-nowrap text-white">
            Notes
          </span>
          <a
            href="/create"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
          >
            <PlusIcon className="mr-2 -ml-1 w-5 h-5" />
            New Note
          </a>
        </div>
      </header>
    </div>
  );
}

export default Navbar;
