import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTruck } from "react-icons/fa";

import TruckCard from "../components/TruckCard";
import { subscribeToTrucks } from "../services/realtimeTrucksService";

export default function TotalTrucks() {
  const navigate = useNavigate();

  const [trucks, setTrucks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToTrucks(
      (data) => {
        setTrucks(data || []);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Failed to load trucks");
        setLoading(false);
      }
    );

    return () => {
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-700 shadow-lg">

        <div className="max-w-7xl mx-auto px-5 py-4">

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition mb-4"
          >
            <FaArrowLeft />
            <span>Back</span>
          </button>

          <div className="flex items-center justify-between">

            <div>

              <h1 className="text-3xl font-bold">
                Total Trucks
              </h1>

              <p className="text-slate-400 mt-1">
                Live Fleet Monitoring
              </p>

            </div>

            <div className="bg-blue-600 p-4 rounded-xl">

              <FaTruck size={28} />

            </div>

          </div>

        </div>

      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto p-5 pb-24">

        {/* Total Count */}
        {!loading && !error && (
          <div className="bg-slate-800 rounded-xl p-4 mb-6 flex justify-between items-center">

            <div>

              <p className="text-slate-400">
                Total Vehicles
              </p>

              <h2 className="text-3xl font-bold text-green-400">
                {trucks.length}
              </h2>

            </div>

            <FaTruck
              size={40}
              className="text-blue-400"
            />

          </div>
        )}

        {/* Loading */}
        {loading && (

          <div className="flex justify-center items-center h-64">

            <div className="text-lg text-slate-400">
              Loading trucks...
            </div>

          </div>

        )}

        {/* Error */}
        {!loading && error && (

          <div className="bg-red-900/30 border border-red-500 rounded-xl p-5 text-center">

            <h2 className="text-red-400 text-xl font-semibold">
              {error}
            </h2>

          </div>

        )}

        {/* Empty */}
        {!loading && !error && trucks.length === 0 && (

          <div className="bg-slate-800 rounded-xl p-10 text-center">

            <FaTruck
              size={60}
              className="mx-auto text-slate-500 mb-4"
            />

            <h2 className="text-xl font-semibold">
              No Trucks Available
            </h2>

            <p className="text-slate-400 mt-2">
              No realtime truck data found in Firebase.
            </p>

          </div>

        )}

        {/* Truck List */}
        {!loading && !error && trucks.length > 0 && (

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

        )}

      </main>

    </div>
  );
}
