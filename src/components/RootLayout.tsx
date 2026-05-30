import { Outlet } from "react-router-dom";
import { NavBar } from "./NavBar.tsx";

export const RootLayout = () => {
  return (
    <div className="contain-layout">
      <NavBar />
      <main className="content p-4">
        <Outlet />
      </main>
    </div>
  );
};
