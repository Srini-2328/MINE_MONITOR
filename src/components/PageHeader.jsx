import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import TruckCard from "../components/TruckCard";
import BottomNav from "../components/BottomNav";
import { subscribeToTrucks } from "../services/realtimeTrucksService";

const TotalTrucks = () => {
  const navigate = useNavigate();

  const [trucks, setTrucks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToTrucks(
      (list) => {
        setTrucks(list);
        setLoading(false);
      },
      (err) => {
        setError(err?.message || "Failed to load trucks");
        setLoading(false);
      }
    );

    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-24">

      {/* Header */}
      <div className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-700">

        <div className="max-w-7xl mx-auto px-5 py-5">

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition mb-4"
          >
            <FaArrowLeft />
            Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold text-white">
            Total Trucks
          </h1>

          <p className="text-slate-400 mt-1">
            All Trucks in Realtime
          </p>

        </div>

      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-5">

        {loading ? (

          <div className="text-center py-20">

            <div className="text-slate-400 text-lg">
              Loading trucks...
            </div>

          </div>

        ) : error ? (

          <div className="text-center py-20">

            <div className="text-red-400 text-lg">
              {error}
            </div>

          </div>

        ) : trucks.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {trucks.map((truck) => (

              <TruckCard
                key={truck.id}
                truck={truck}
                expandedFields={[
                  "mobileNumber",
                  "destination",
                ]}
              />

            ))}

          </div>

        ) : (

          <div className="text-center py-20">

            <div className="text-6xl mb-4">
              🚚
            </div>

            <h2 className="text-2xl text-white font-semibold mb-2">
              No Trucks Found
            </h2>

            <p className="text-slate-400">
              No realtime truck data available.
            </p>

          </div>
          

        )}

      </div>

      {/* Bottom Navigation */}
      <BottomNav />

    </div>
  );
};

export default TotalTrucks;