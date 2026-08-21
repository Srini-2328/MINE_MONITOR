# Firebase Realtime Database schema (Mining Truck Monitoring)

This frontend expects **Firebase Realtime Database** data under:

- `vehicles/{vehicleId}/...`

Where `vehicleId` is the key used by ESP32 (can be truck number or any unique ID).

## Required per truck fields (RTDB)

ESP32 should write at least these fields (types are flexible, but string/number recommended):

- `truck_number` : string (e.g. `"MT-001"`)
- `driver_attendance` : string or number (e.g. `"Present"`, minutes, or timestamp depending on your definition)
- `latitude` : number (decimal degrees)
- `longitude` : number (decimal degrees)
- `load_cell_weight` : number (tons)
- `status` : string enum (one of `LOADING`, `RESTING`, `TRAVELLING`)
- `trip_count` : number (integer)
- `destination` : string
- `timestamp` : number (milliseconds since epoch) OR ISO string

## Optional / legacy fields supported by the current UI mapping

Depending on what your ESP32 already produces, the app can also handle:

- `location` : string (legacy status source)
  - `IN_TRANSIT` -> `travelling`
  - `UNLOAD_ZONE` -> `loading`
  - `PIT_ZONE` -> `resting`
- `driver_name` : string (used by UI)
- `driver_mobile` : string (used by UI)
- `weight` : number (fallback for `load_cell_weight`)

## Status mapping rules used by the frontend

The dashboard UI expects:

- `loading` | `resting` | `travelling`

The frontend derives UI status like this:

- If `location` is present:
  - `IN_TRANSIT` -> `travelling`
  - `UNLOAD_ZONE` -> `loading`
  - `PIT_ZONE` -> `resting`
- Else if `status` is present:
  - `AUTHORIZED` -> `travelling` (legacy)
  - otherwise -> `resting`

> Recommendation: Write `location` OR `status` consistently. Prefer writing `location` with the values above.

## Example RTDB payload (single truck)

```json
{
  "vehicles": {
    "MT-001": {
      "truck_number": "MT-001",
      "driver_attendance": "Present",
      "latitude": 17.123456,
      "longitude": 78.987654,
      "load_cell_weight": 85.2,
      "status": "LOADING",
      "trip_count": 46,
      "destination": "Site A - North Pit",
      "timestamp": 1712345678901,

      "driver_name": "John Smith",
      "driver_mobile": "+91 98765 43210",
      "location": "UNLOAD_ZONE"
    }
  }
}
```

## Notes for ESP32

- Prefer `vehicles/<vehicleId>` updates with a full object so the UI always has consistent values.
- Write `timestamp` on every update.
- Use small payloads to avoid bandwidth spikes.

