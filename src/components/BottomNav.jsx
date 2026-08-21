import { NavLink } from "react-router-dom";
import { Home, Truck, Map, Bell, BarChart3 } from "lucide-react";

export default function BottomNav() {

  const navStyle = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 text-xs transition-all ${
      isActive ? "text-blue-600" : "text-slate-500"
    }`;

  const iconStyle = ({ isActive }) =>
    `p-2 rounded-full transition-all ${
      isActive 
        ? "bg-blue-600 text-white shadow-md scale-110" 
        : "text-slate-500"
    }`;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg flex justify-around py-3 z-50">

      <NavLink to="/dashboard" className={navStyle}>
        {({ isActive }) => (
          <>
            <div className={iconStyle({isActive})}>
              <Home size={22} />
            </div>
            <span>Home</span>
          </>
        )}
      </NavLink>


      <NavLink to="/total" className={navStyle}>
        {({ isActive }) => (
          <>
            <div className={iconStyle({isActive})}>
              <Truck size={22} />
            </div>
            <span>Trucks</span>
          </>
        )}
      </NavLink>


      <NavLink to="/map" className={navStyle}>
        {({ isActive }) => (
          <>
            <div className={iconStyle({isActive})}>
              <Map size={22} />
            </div>
            <span>Map</span>
          </>
        )}
      </NavLink>


      <NavLink to="/alerts" className={navStyle}>
        {({ isActive }) => (
          <>
            <div className={iconStyle({isActive})}>
              <Bell size={22} />
            </div>
            <span>Alerts</span>
          </>
        )}
      </NavLink>


      <NavLink to="/analytics" className={navStyle}>
        {({ isActive }) => (
          <>
            <div className={iconStyle({isActive})}>
              <BarChart3 size={22} />
            </div>
            <span>Analytics</span>
          </>
        )}
      </NavLink>

    </div>
  );
}