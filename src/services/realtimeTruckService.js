import { ref, onValue, off } from "firebase/database";
import { db } from "../firebase/firebase";

function safeString(value) {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

function normalizeStatus(status) {
  return safeString(status).toLowerCase();
}

function formatTruck(id, truck) {
  return {
    id,
    truckId: truck.truckId || id,
    vehicleNumber: truck.vehicleNumber || truck.truck_number || id,

    driverName: truck.driverName || truck.driver_name || "Driver",
    driverPhoto:
      truck.driverPhoto ||
      truck.driver_photo ||
      "https://via.placeholder.com/150",

    mobileNumber:
      truck.driverMobile ||
      truck.mobileNumber ||
      truck.driver_mobile ||
      "N/A",

    destination: truck.destination || "-",

    status: normalizeStatus(truck.status),

    tripsCount:
      truck.tripCountToday ||
      truck.dailyTripCount ||
      truck.tripsCount ||
      0,

    loadWeight: truck.loadWeight || "0 Tons",

    gpsRoute:
      truck.gpsRoute ||
      (truck.gpsLatitude && truck.gpsLongitude
        ? `${truck.gpsLatitude}, ${truck.gpsLongitude}`
        : "-"),

    fuelLevel: truck.fuelLevel || "0%",

    maintenanceCount: truck.maintenanceCount || 0,

    lastMaintenance:
      truck.lastMaintenance ||
      truck.lastMaintenanceDate ||
      "-",

    contractRemainingDays:
      truck.contractRemainingDays || 0,

    ...truck,
  };
}

export function subscribeToTrucks(onData, onError) {
  // Keep existing API style from realtimeTrucksService, but ensure this service also exists per requirements.
  // NOTE: We return the raw mapped objects to keep ALL Firebase fields.
  // If you want a consistent mapping, update subscribeToTruck below.
  const trucksRef = ref(db, "trucks");

  return onValue(
    trucksRef,
    (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        onData([]);
        return;
      }

      const trucks = Object.entries(data).map(([id, truck]) => ({
        id,
        ...(truck || {}),
        truckId: truck?.truckId ?? id,
      }));

      onData(trucks);
    },
    (error) => {
      console.error(error);
      if (onError) onError(error);
    }
  );
}

export const subscribeToTruckNew = (truckId, callback, onError) => {
  const truckRef = ref(db, `trucks/${truckId}`);

  const unsubscribe = onValue(
    truckRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(null);
        return;
      }

      const raw = snapshot.val() || {};
      callback({
        id: truckId,
        ...(raw || {}),
        truckId: raw?.truckId ?? truckId,
      });
    },
    (error) => {
      console.error(error);
      if (onError) onError(error);
    }
  );

  return () => off(truckRef);
}

export function subscribeToTrucksByStatus(status, onData, onError) {
  const normalized = safeString(status).toLowerCase();

  return subscribeToTrucks(
    (trucks) => {
      onData(trucks.filter((t) => safeString(t?.status).toLowerCase() === normalized));
    },
    onError
  );
}

// Backward compatible default export name
// Backward compatible alias (old UI expects subscribeToTruck(truckId, cb, onError))
export const subscribeToTruckOld = subscribeToTruckNew;

// This implementation must return ALL Firebase fields (no legacy normalization)
// Keep subscribeToTruck export name for existing imports
export const subscribeToTruck = (truckId, callback, onError) => {
  const truckRef = ref(db, `trucks/${truckId}`);

  const unsubscribe = onValue(
    truckRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(null);
        return;
      }

      const raw = snapshot.val() || {};
      callback({
        id: truckId,
        ...raw,
        truckId: raw?.truckId ?? truckId,
      });
    },
    (error) => {
      console.error(error);
      if (onError) onError(error);
    }
  );

  return () => off(truckRef);
};