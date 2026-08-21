import { getDatabase, ref, onValue } from "firebase/database";
import { app } from "../firebase/firebaseConfig";

const db = getDatabase(app);

export function subscribeToTrucks(onData, onError) {
  const trucksRef = ref(db, "trucks");

  return onValue(
    trucksRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        onData([]);
        return;
      }

      const data = snapshot.val();

      const trucks = Object.entries(data).map(([id, truck]) => ({
        id,
        truckId: truck.truckId || id,
        vehicleNumber: truck.vehicleNumber || "",
        truckModel: truck.truckModel || "",
        truckBrand: truck.truckBrand || "",
        truckType: truck.truckType || "",
        driverId: truck.driverId || "",
        driverName: truck.driverName || "",
        driverPhoto: truck.driverPhoto || "/drivers/default.jpg",
        driverMobile: truck.driverMobile || "",
        driverLicenseNumber: truck.driverLicenseNumber || "",
        driverExperience: truck.driverExperience || "",
        driverShift: truck.driverShift || "",
        driverAttendance: truck.driverAttendance || "",
        status: (truck.status || "").toLowerCase(),
        currentLocation: truck.currentLocation || "",
        destination: truck.destination || "",
        gpsLatitude: truck.gpsLatitude || 0,
        gpsLongitude: truck.gpsLongitude || 0,
        speed: truck.speed || 0,
        routeStatus: truck.routeStatus || "",
        loadWeight: truck.loadWeight || 0,
        maximumCapacity: truck.maximumCapacity || 0,
        materialType: truck.materialType || "",
        dailyTripCount: truck.dailyTripCount || 0,
        weeklyTripCount: truck.weeklyTripCount || 0,
        monthlyTripCount: truck.monthlyTripCount || 0,
        totalTripCount: truck.totalTripCount || 0,
        fuelLevel: truck.fuelLevel || "0%",
        fuelConsumption: truck.fuelConsumption || 0,
        vehicleHealth: truck.vehicleHealth || "",
        maintenanceCount: truck.maintenanceCount || 0,
        lastMaintenanceDate: truck.lastMaintenanceDate || "",
        nextMaintenanceDate: truck.nextMaintenanceDate || "",
        contractCompany: truck.contractCompany || "",
        contractRemainingDays: truck.contractRemainingDays || 0,
        insuranceExpiry: truck.insuranceExpiry || "",
        fitnessCertificateExpiry: truck.fitnessCertificateExpiry || "",
        pollutionCertificateExpiry: truck.pollutionCertificateExpiry || "",
        engineHours: truck.engineHours || 0,
        batteryHealth: truck.batteryHealth || "",
        tyreCondition: truck.tyreCondition || "",
        brakeStatus: truck.brakeStatus || "",
        relayStatus: truck.relayStatus || "",
        gpsStatus: truck.gpsStatus || "",
        gsmSignal: truck.gsmSignal || 0,
        loadCellStatus: truck.loadCellStatus || "",
        esp32Status: truck.esp32Status || "",
        lcdStatus: truck.lcdStatus || "",
        alerts: truck.alerts || [],
        createdAt: truck.createdAt || "",
        updatedAt: truck.updatedAt || "",
      }));

      onData(trucks);
    },
    (error) => {
      console.error(error);
      if (onError) onError(error);
    }
  );
}

export function subscribeToTrucksByStatus(status, onData, onError) {
  return subscribeToTrucks(
    (trucks) => {
      onData(
        trucks.filter(
          (truck) => truck.status === status.toLowerCase()
        )
      );
    },
    onError
  );
}