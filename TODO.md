# TODO - Truck Monitoring Dashboard UI + Driver Info

- [x] Update `src/components/TruckCard.jsx`
  - [x] Redesign Level 0 collapsed card to show ONLY: driver photo, vehicle number, driver name, brand+model, status badge

- [x] Apply enterprise glassmorphism/premium dark styling (spacing, rounded corners, shadows, hover)

  - [x] Add fallback avatar when `truck.driverPhoto` missing

  - [ ] Format driver mobile as `📞 ${driverMobile}` when present
  - [ ] Ensure Level 1 expansion shows ONLY: Trip Details, Contract, Maintenance, Driver, and the existing "View Full Details" button (no truck specs)
- [ ] Update `src/components/TruckDetailsModal.jsx`
  - [ ] Redesign modal UI (glassmorphism/premium dark theme) without changing section content/fields
  - [ ] Add fallback avatar when driverPhoto missing
  - [ ] Format driver mobile as `📞 ${driverMobile}` when present
  - [ ] Ensure modal still renders all required sections and uses only existing Firebase field names
- [ ] Verify expand/collapse workflow and modal open/close works
- [ ] Smoke test in dev server (`npm run dev` or equivalent)
