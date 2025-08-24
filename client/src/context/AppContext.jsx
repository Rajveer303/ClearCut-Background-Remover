import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

// ✅ Context create + export
export const AppContext = createContext();

const AppProvider = ({ children }) => {
  const { getToken } = useAuth();
  const [credits, setCredits] = useState(0);

  // Load credits from backend
  const loadCreditsData = async () => {
    try {
      const token = await getToken();
      const res = await axios.get("/api/user/credits", {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("Credits API response:", res.data);
      setCredits(res.data.credits);
    } catch (err) {
      console.error("Failed to load credits:", err.message);
    }
  };

  // 🔥 Background Removal Function
  const removeBg = async (file) => {
    try {
      const token = await getToken();

      const formData = new FormData();
      formData.append("image", file);

      const res = await axios.post("/api/remove-bg", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("removeBg result:", res.data);
      return res.data; // processed image URL/base64
    } catch (err) {
      console.error("Background removal failed:", err.message);
    }
  };

  useEffect(() => {
    loadCreditsData();
  }, []);

  return (
    <AppContext.Provider value={{ credits, loadCreditsData, removeBg }}>
      {children}
    </AppContext.Provider>
  );
};

// ✅ Default export provider, named export context
export { AppProvider as default };
