import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "@/components/layouts/DashboardLayout/DashboardLayout";

import AllWorkPage from "@/pages/production/AllWorkPage";
import ShootsPage from "./pages/production/ShootsPage";
import PostPage from "./pages/production/PostPage";
import DeliveriesPage from "./pages/production/DeliveriesPage";
import ClientPage from "./pages/clients/ClientPage";
import AdminPage from "@/pages/admin/AdminPage";
import HiringPage from "@/pages/hiring/HiringPage";

const App = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Navigate to="/work" replace />} />

        <Route path="/work" element={<AllWorkPage />} />

        <Route path="/shoots" element={<ShootsPage />} />
        <Route path="/post" element={<PostPage />} />
        <Route path="/deliveries" element={<DeliveriesPage />} />
        <Route path="/clients/:clientId" element={<ClientPage />} />

        <Route path="/admin" element={<AdminPage />} />
        <Route path="/hiring" element={<HiringPage />} />
      </Route>

      <Route path="*" element={<h1>Page Not Found</h1>} />
    </Routes>
  );
};

export default App;
