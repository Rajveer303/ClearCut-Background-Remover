import React, { useEffect, useState, useContext } from "react";
// import UploadPhoto from "./components/UploadPhoto";
import { AppContext } from "../context/AppContext";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { toast } from "react-toastify";

const Dashboard = () => {
  const { getToken } = useAuth();
  const { backendUrl, loadCreditsData } = useContext(AppContext);
  const [credits, setCredits] = useState(0);

  // Load user credits
  const fetchCredits = async () => {
    try {
      const token = await getToken();
      const res = await axios.get(`${backendUrl}/api/user/credits`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setCredits(res.data.credits ?? 0);
      } else {
        toast.warning(res.data.message || "Unable to fetch credits");
        setCredits(0);
      }
    } catch (err) {
      console.error("Credits error:", err);
      setCredits(0);
    }
  };

  useEffect(() => {
    fetchCredits();
  }, []);

  return (
    <div className="min-h-[82vh] text-center pt-14 mb-10">
      <h1 className="text-2xl md:text-3xl font-semibold mb-4">
        Your Credits: <span className="text-gray-800">{credits}</span>
      </h1>

      <h2 className="text-xl mb-6">Upload a Photo</h2>
      <div className="flex justify-center">
        <UploadPhoto backendUrl={backendUrl} />
      </div>
    </div>
  );
};

export default Dashboard;
