// LeftBar.jsx
import { Home, Brain, Calendar, Tractor, Wallet, BarChart3, User, DollarSign, Grid } from "lucide-react";
import { NavLink } from "react-router-dom";

const LeftBar = () => {
  return (
    <aside className="tracking-tight h-screen fixed left-0 top-0 bg-white border-r flex flex-col justify-between">
      <div>
        <div className="p-6 font-bold text-green-600 text-sm">Farmify</div>

        <nav className="flex flex-col gap-1  text-xs">
          <NavLink to="/" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <Home size={20} /> Home
          </NavLink>
          <NavLink to="/brain" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <Brain size={20} /> Brain
          </NavLink>
          <NavLink to="/planner" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <Calendar size={20} /> Planner
          </NavLink>
          <NavLink to="/equipment" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <Tractor size={20} /> Equipment
          </NavLink>
          <NavLink to="/finances" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <Wallet size={20} /> Finances
          </NavLink>
          <NavLink to="/analytics" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <BarChart3 size={20} /> Analytics
          </NavLink>
          <NavLink to="/sales" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <DollarSign size={20} /> Sales
          </NavLink>
            <NavLink to="/blockscard" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
            <Grid size={20} /> blocks
          </NavLink>
        </nav>
      </div>

      <div className="p-4 border-t">
        <NavLink to="/profile" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100">
          <User size={20} /> Profile
        </NavLink>
      </div>
    </aside>
  );
};

export default LeftBar;
