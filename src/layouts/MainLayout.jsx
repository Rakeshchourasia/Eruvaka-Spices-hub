import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="min-vh-100 w-100">
      <Outlet />
    </div>
  );
}