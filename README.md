# Mining Truck Monitoring System

A professional web application for monitoring mining trucks built with React.js and Tailwind CSS.

## Features

- **Supervisor Login**: Phone number + OTP authentication (simulated)
- **Dashboard**: 4 main metric cards showing truck status counts
- **Loading Trucks Page**: View trucks currently loading
- **Resting Trucks Page**: View trucks on break
- **Travelling Trucks Page**: View trucks en route
- **Expandable Cards**: Click any truck card to see driver details and destination

## Tech Stack

- React.js 18
- React Router DOM 6
- Tailwind CSS 3
- Vite (build tool)

## Project Structure

```
p:/Niral/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── truckData.js
│   ├── components/
│   │   └── TruckCard.jsx
│   └── pages/
│       ├── LoginPage.jsx
│       ├── Dashboard.jsx
│       ├── LoadingTrucks.jsx
│       ├── RestingTrucks.jsx
│       └── TravellingTrucks.jsx
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Usage

1. Run `npm install` to install all dependencies
2. Run `npm run dev` to start the development server
3. Open http://localhost:5173 in your browser

### Login Demo

1. Enter a 10-digit phone number (e.g., 9876543210)
2. Click "Get OTP" button
3. Enter OTP: `123456`
4. Enter your Name and Supervisor ID
5. Click Login

## Design

- Dark theme with blue/slate color palette
- Responsive design (mobile + desktop)
- Card-based UI with hover effects
- Smooth animations and transitions
- Modern dashboard styling
