import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function DashboardLayout() {
  const linkClasses = "px-4 py-2 text-gray-700";
  const activeLinkClasses = "px-4 py-2 text-green-600 font-semibold";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-green-600 text-white p-4 text-xl font-bold text-center">
        Workout Management
      </header>

      <nav className="flex justify-between gap-4 p-2 border-b border-gray-400 my-4">
        <NavLink
          to="workoutplan"
          className={({ isActive }) =>
            isActive ? activeLinkClasses : linkClasses
          }
        >
          Workout Plan
        </NavLink>

        <NavLink
          to="test"
          className={({ isActive }) =>
            isActive ? activeLinkClasses : linkClasses
          }
        >
          Test
        </NavLink>

        <NavLink
          to="availability"
          className={({ isActive }) =>
            isActive ? activeLinkClasses : linkClasses
          }
        >
          Availability
        </NavLink>
      </nav>

      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
