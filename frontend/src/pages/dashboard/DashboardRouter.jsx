import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../../api/axios";

import DonorDashboard from "./donor/DonorDashboard";
import HospitalDashboard from "./hospital/HospitalDashboard";
import HospitalWithBank from "./hospital/HospitalWithBank";
import BloodBankDashboard from "./bloodbank/BloodBankDashboard";
import AdminDashboard from "./admin/AdminDashboard";

function DashboardRouter() {
  const [data, setData] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/profile/status");
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [location.key, location.pathname]);

  if (!data) return <p>Loading...</p>;

  if (data.user_type === "donor") {
    return <DonorDashboard />;
  }

  if (data.user_type === "hospital") {
    if (data.owns_bank) {
      return <HospitalWithBank />;
    }
    return <HospitalDashboard />;
  }

  if (data.user_type === "blood_bank") {
    return <BloodBankDashboard />;
  }

  if (data.user_type === "admin") {
    return <AdminDashboard />;
  }

  return <h1>Dashboard Error</h1>;
}

export default DashboardRouter;