
import React from "react";
import {Link,useParams} from "react-router-dom";
import {subscribeToTruck} from "../services/realtimeTruckService";
import BottomNav from "../components/BottomNav";
export default function TruckDetails(){
 const {truckId}=useParams();
 const [truck,setTruck]=React.useState(null);
 const [loading,setLoading]=React.useState(true);
 React.useEffect(()=>{
  const unsub=subscribeToTruck(truckId,(t)=>{setTruck(t);setLoading(false);},()=>setLoading(false));
  return ()=>typeof unsub==="function"&&unsub();
 },[truckId]);
 if(loading) return <div className="p-6 text-white">Loading...</div>;
 if(!truck) return <div className="p-6 text-white">Truck not found</div>;
 const Item=({l,v})=><div className="bg-slate-800 p-3 rounded"><div className="text-xs text-slate-400">{l}</div><div className="text-white break-all">{String(v??"—")}</div></div>;
 return <div className="min-h-screen bg-slate-900 text-white p-6">
 <Link to="/total" className="underline">← Back</Link>
 <h1 className="text-3xl font-bold mb-4">{truck.truckId}</h1>
 <div className="grid md:grid-cols-3 gap-4">
 <Item l="Vehicle Number" v={truck.vehicleNumber}/>
 <Item l="Truck Brand" v={truck.truckBrand}/>
 <Item l="Truck Model" v={truck.truckModel}/>
 <Item l="Truck Type" v={truck.truckType}/>
 <Item l="Driver ID" v={truck.driverId}/>
 <Item l="Driver Name" v={truck.driverName}/>
 <Item l="Driver Mobile" v={truck.driverMobile}/>
 <Item l="License" v={truck.driverLicenseNumber}/>
 <Item l="Experience" v={truck.driverExperience}/>
 <Item l="Shift" v={truck.driverShift}/>
 <Item l="Attendance" v={truck.driverAttendance}/>
 <Item l="Status" v={truck.status}/>
 <Item l="Current Location" v={truck.currentLocation}/>
 <Item l="Destination" v={truck.destination}/>
 <Item l="Latitude" v={truck.gpsLatitude}/>
 <Item l="Longitude" v={truck.gpsLongitude}/>
 <Item l="Speed" v={truck.speed+" km/h"}/>
 <Item l="Route Status" v={truck.routeStatus}/>
 <Item l="Load Weight" v={truck.loadWeight}/>
 <Item l="Maximum Capacity" v={truck.maximumCapacity}/>
 <Item l="Material Type" v={truck.materialType}/>
 <Item l="Daily Trips" v={truck.dailyTripCount}/>
 <Item l="Weekly Trips" v={truck.weeklyTripCount}/>
 <Item l="Monthly Trips" v={truck.monthlyTripCount}/>
 <Item l="Total Trips" v={truck.totalTripCount}/>
 <Item l="Fuel Level" v={truck.fuelLevel}/>
 <Item l="Fuel Consumption" v={truck.fuelConsumption}/>
 <Item l="Vehicle Health" v={truck.vehicleHealth}/>
 <Item l="Maintenance Count" v={truck.maintenanceCount}/>
 <Item l="Last Maintenance" v={truck.lastMaintenanceDate}/>
 <Item l="Next Maintenance" v={truck.nextMaintenanceDate}/>
 <Item l="Contract Company" v={truck.contractCompany}/>
 <Item l="Contract Remaining Days" v={truck.contractRemainingDays}/>
 <Item l="Insurance Expiry" v={truck.insuranceExpiry}/>
 <Item l="Fitness Expiry" v={truck.fitnessCertificateExpiry}/>
 <Item l="Pollution Expiry" v={truck.pollutionCertificateExpiry}/>
 <Item l="Engine Hours" v={truck.engineHours}/>
 <Item l="Battery Health" v={truck.batteryHealth}/>
 <Item l="Tyre Condition" v={truck.tyreCondition}/>
 <Item l="Brake Status" v={truck.brakeStatus}/>
 <Item l="Relay Status" v={truck.relayStatus}/>
 <Item l="GPS Status" v={truck.gpsStatus}/>
 <Item l="GSM Signal" v={truck.gsmSignal}/>
 <Item l="Load Cell" v={truck.loadCellStatus}/>
 <Item l="ESP32" v={truck.esp32Status}/>
 <Item l="LCD" v={truck.lcdStatus}/>
 <Item l="Alerts" v={(truck.alerts||[]).join(", ")||"None"}/>
 <Item l="Created At" v={truck.createdAt}/>
 <Item l="Updated At" v={truck.updatedAt}/>
 </div></div>;
}
