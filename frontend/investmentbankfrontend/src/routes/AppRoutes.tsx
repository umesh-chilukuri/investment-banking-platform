import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../features/auth/LoginPage";
import PrivateRoute from "./PrivateRoute";
import CreateDealForm from "../features/deals/CreateDealForm";
import DealDetails from "../features/deals/DealDetails";
import KanbanBoard from "../features/deals/KanbanBoard";
import RoleRoute from "./RoleRoute";
import UserManagement from "../features/users/UserManagement";
import CreateAdminPage from "../features/users/CreateAdminPage";
import MainLayout from "../components/layout/MainLayout";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/setup" element={<CreateAdminPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <MainLayout>
              <>
                <CreateDealForm />
                <KanbanBoard />
              </>
            </MainLayout>
          </PrivateRoute>
        }
      />

      {/* DEAL DETAILS */}
      <Route
        path="/deals/:id"
        element={
          <PrivateRoute>
            <MainLayout>
              <DealDetails />
            </MainLayout>
          </PrivateRoute>
        }
      />

      {/* ADMIN USERS */}
      <Route
        path="/admin/users"
        element={
          <PrivateRoute>
            <RoleRoute role="ADMIN">
              <MainLayout>
                <UserManagement />
              </MainLayout>
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
