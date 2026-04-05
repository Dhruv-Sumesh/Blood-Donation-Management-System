import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ProtectedRoute from "./routes/ProtectedRoutes";
import DonorSetup from "./pages/setup/DonorSetup";
import HospitalSetup from "./pages/setup/HospitalSetup";
import BloodBankSetup from "./pages/setup/BloodBankSetup";
import DashboardLayout from "./pages/Layouts/DashboardLayout";
import DashboardRouter from "./pages/dashboard/DashboardRouter";

// Hospital imports
import HospitalDashboard from "./pages/dashboard/hospital/HospitalDashboard";
import RequestBlood from "./pages/dashboard/hospital/RequestBlood";
import MyRequests from "./pages/dashboard/hospital/MyRequests";
import FindBloodBanks from "./pages/dashboard/hospital/FindBloodBanks";

// Donor imports
import DonorDashboard from "./pages/dashboard/donor/DonorDashboard";
import DonateBlood from "./pages/dashboard/donor/DonateBlood";
import DonationHistory from "./pages/dashboard/donor/DonationHistory";

// Blood Bank imports
import BloodBankDashboard from "./pages/dashboard/bloodbank/BloodBankDashboard";
import Inventory from "./pages/dashboard/bloodbank/Inventory";
import ManageRequests from "./pages/dashboard/bloodbank/ManageRequests";
import RecordDonation from "./pages/dashboard/bloodbank/RecordDonation";

// Admin imports
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";
import AdminManageUsers from "./pages/dashboard/admin/AdminManageUsers";
import AdminHospitals from "./pages/dashboard/admin/AdminHospitals";
import AdminBloodBanks from "./pages/dashboard/admin/AdminBloodBanks";

// Shared imports
import Profile from "./pages/dashboard/shared/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>

            <Route path="/dashboard" element={<DashboardRouter />} />

            {/* Hospital Routes */}
            <Route path="/dashboard/request" element={<RequestBlood />} />
            <Route path="/dashboard/my-requests" element={<MyRequests />} />
            <Route path="/dashboard/find-banks" element={<FindBloodBanks />} />

            {/* Donor Routes */}
            <Route path="/dashboard/donate" element={<DonateBlood />} />
            <Route path="/dashboard/history" element={<DonationHistory />} />

            {/* Blood Bank Routes */}
            <Route path="/dashboard/inventory" element={<Inventory />} />
            <Route path="/dashboard/manage-requests" element={<ManageRequests />} />
            <Route path="/dashboard/record-donation" element={<RecordDonation />} />
            
            {/* Admin Routes */}
            <Route path="/dashboard/manage-users" element={<AdminManageUsers />} />
            <Route path="/dashboard/hospitals" element={<AdminHospitals />} />
            <Route path="/dashboard/blood-banks" element={<AdminBloodBanks />} />

            {/* shared routes */}
            <Route path="/dashboard/profile" element={<Profile />} />

          </Route>
          <Route path="/setup/donor" element={<DonorSetup />} />
          <Route path="/setup/hospital" element={<HospitalSetup />} />
          <Route path="/setup/bloodbank" element={<BloodBankSetup />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;