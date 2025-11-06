import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Topbar from "./Topbar";
import Sidebar from "../components/LeftBar";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Topbar + Main content shifted right */}
      <div className="flex flex-col flex-1 ml-25">
        {/* Topbar always at top */}
        <Topbar />

        {/* Content section */}
        <div className="flex flex-col flex-1 overflow-auto">
          <Navbar />
          <main className="flex-1 p-4 overflow-y-auto">
            <Outlet />
          </main>
        </div>

        {/* Footer at bottom */}
        <Footer />
      </div>
    </div>
  );
};

export default UserLayout;
