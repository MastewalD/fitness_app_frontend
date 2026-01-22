import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import DashboardLayout from "../pages/dashbord";
import WorkoutPlan from "../pages/workout/WorkoutPlansPage";
import AvailabilityPage from "../pages/availability/AvailabilityPage";
import CreateAvailabilityPage from "../pages/availability/AddAvailabitly";
import OAuthCallback from "../shared/components/OAuthCallback";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="workoutplan" replace />} />
          <Route path="workoutplan" element={<WorkoutPlan />} />
          <Route path="test" element={<AvailabilityPage />} />
          <Route path="availability" element={<CreateAvailabilityPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
