
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from "react-icons/hi2";
import {
  MdOutlineAttachMoney,
  MdOutlineInventory2,
  MdOutlineTaskAlt,
  MdOutlineTrendingUp,
  MdOutlineBarChart,
  MdOutlinePeople,
  MdOutlineAnalytics,
  MdOutlineSettings,
} from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { RiRobot2Line } from "react-icons/ri";
import Searchbar from "./Searchbar";
import CartDrawer from "./CartDrawer";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const toggleCartDrawer = () => setDrawerOpen(!drawerOpen);
  const toggleNavDrawer = () => setNavDrawerOpen(!navDrawerOpen);

  return (
    <>
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Left: Logo */}
        <div>
          <Link to="/" className="text-2xl font-medium">
            
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex space-x-6 text-xs text-gray-600">
          <Link to="/expenses" className="flex items-center gap-1 hover:text-black">
            <MdOutlineAttachMoney />expenses
          </Link>
          <Link to="/revenue" className="flex items-center gap-1 hover:text-black">
            <MdOutlineTrendingUp /> revenue
          </Link>
          <Link to="/tasks" className="flex items-center gap-1 hover:text-black">
             <MdOutlineTaskAlt />task
          </Link>
          <Link to="/inventory" className="flex items-center gap-1 hover:text-black">
            <MdOutlineInventory2 /> inventory
          </Link>
          <Link to="/crops" className="flex items-center gap-1 hover:text-black">
            #crops <MdOutlineBarChart />
          </Link>
          <Link to="#" className="flex items-center gap-1 hover:text-black">
            <MdOutlineAnalytics />crop analytics
          </Link>
          <Link to="/attendance" className="flex items-center gap-1 hover:text-black">
            <MdOutlinePeople /> attendance
          </Link>
          <Link to="/ai" className="flex items-center gap-1 hover:text-black">
           <RiRobot2Line /> ai 
          </Link>
        </div>

        {/* Right: User, Cart, Search, Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Link to="/profile" className="hover:text-black">
            <HiOutlineUser className="h-5 w-5 text-gray-600" />
          </Link>
          <button onClick={toggleCartDrawer} className="relative hover:text-black">
            <HiOutlineShoppingBag className="h-5 w-5 text-gray-600" />
            <span className="absolute -top-1 bg-red-500 text-white text-xs rounded-full px-2">
              4
            </span>
          </button>
          <div className="overflow-hidden">
            <Searchbar />
          </div>
          <button onClick={toggleNavDrawer} className="md:hidden">
            <HiBars3BottomRight className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          navDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={toggleNavDrawer}>
            <IoMdClose className="h-5 w-5 text-gray-400" />
          </button>
        </div>

        <h4 className="m-2 tracking-tighter font-semibold mb-4">Menu</h4>
        <nav className="space-y-4">
          <Link to="/expenses" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlineAttachMoney /> expenses
          </Link>
          <Link to="/inventory" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlineInventory2 /> inventory
          </Link>
          <Link to="/revenue" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlineTrendingUp /> revenue
          </Link>
          <Link to="/attendance" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlinePeople /> attendance
          </Link>
          <Link to="/crops" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlineBarChart /> crops
          </Link>
          <Link to="#" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlineAnalytics /> crop analytics
          </Link>
          <Link to="/ai" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <RiRobot2Line /> ai
          </Link>
          <Link to="#" onClick={toggleNavDrawer} className="block m-2 text-xs text-gray-600 hover:text-black flex items-center gap-2">
            <MdOutlineSettings /> settings
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
