import React, { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { credits, loadCreditsData } = useContext(AppContext);

  // Credits load on component mount
  useEffect(() => {
    loadCreditsData();
  }, []);

  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white">
      <h1 className="text-xl font-bold text-gray-800">ClearCut</h1>

      <div className="flex items-center gap-6">
        {/* Show available credits */}
        <span className="text-gray-600 font-medium">
          Credits: <span className="text-blue-600">{credits}</span>
        </span>

        {/* Example placeholder profile / login button */}
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Profile
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
