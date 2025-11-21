import { Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <div className="container mx-auto p-4">
      <Outlet />
    </div>
  );
}
