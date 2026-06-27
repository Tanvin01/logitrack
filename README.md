# LogiTrack — Inventory & Logistics Management Dashboard

![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

A logistics and inventory management platform for warehouse operations: real-time stock tracking, shipment management, supplier portals, and comprehensive analytics.

## ✨ Features

- **Inventory Dashboard** — Real-time stock levels with low-stock alerts
- **Product Management** — SKU management with variants, categories, and barcode scanning
- **Shipment Tracking** — Multi-carrier shipment tracking with status timeline
- **Supplier Portal** — Supplier management with purchase order workflow
- **Warehouse Zones** — Multi-location warehouse with bin/shelf organisation
- **Demand Forecasting** — ML-lite forecasting using historical data trends
- **Reports** — Inventory turnover, shrinkage, and reorder reports
- **Barcode Integration** — Browser-based barcode scanner support
- **Role-Based Access** — Admin, warehouse manager, picker, and read-only roles
- **Audit Trail** — Complete change log for inventory adjustments

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| State | Redux Toolkit + RTK Query |
| Charts | Recharts |
| Styling | Tailwind CSS + Headless UI |
| Backend | Node.js + Express + TypeScript |
| Database | MongoDB + Mongoose |
| Cache | Redis |
| Auth | JWT + RBAC |
| Export | ExcelJS (Excel reports) |
| Deployment | Docker + Railway |

## 📊 Dashboard Overview

```
┌──────────────────────────────────────────────────────────┐
│ LogiTrack                          🔔 3 alerts           │
├────────────┬────────────┬────────────┬───────────────────┤
│ Total SKUs │  In Stock  │ Low Stock  │  Pending Orders   │
│   4,821    │   4,205    │     38     │       127         │
├────────────┴────────────┴────────────┴───────────────────┤
│ Inventory Value Trend (12 months)                        │
│ [Line Chart with inventory value over time]              │
├──────────────────────┬───────────────────────────────────┤
│ Low Stock Alerts     │ Recent Shipments                  │
│ ⚠ SKU-4821  2 left  │ #SHP-001  In Transit    ETA: 2d  │
│ ⚠ SKU-2033  0 left  │ #SHP-002  Delivered     ✓        │
│ ⚠ SKU-9912  5 left  │ #SHP-003  Processing             │
└──────────────────────┴───────────────────────────────────┘
```

## 🗂 Project Structure

```
logitrack/
├── client/
│   ├── src/
│   │   ├── features/
│   │   │   ├── inventory/
│   │   │   ├── shipments/
│   │   │   ├── suppliers/
│   │   │   └── analytics/
│   │   ├── store/
│   │   │   ├── index.ts          # Redux store
│   │   │   └── api/              # RTK Query API slices
│   │   └── components/
└── server/
    ├── src/
    │   ├── models/
    │   │   ├── Product.ts
    │   │   ├── Stock.ts
    │   │   ├── Shipment.ts
    │   │   └── Supplier.ts
    │   ├── routes/
    │   ├── middleware/
    │   └── jobs/               # Cron jobs for alerts
    └── Dockerfile
```

## 🚀 Getting Started

```bash
git clone https://github.com/Tanvin01/logitrack.git
cd logitrack
npm install

# With Docker:
docker-compose up -d

# Without Docker:
cp .env.example .env
npm run dev
```

### API Endpoints

```
GET    /api/inventory?page=1&limit=20&lowStock=true
POST   /api/inventory/adjust
GET    /api/shipments?status=in_transit
POST   /api/shipments
GET    /api/suppliers
GET    /api/analytics/turnover?period=monthly
GET    /api/reports/export?format=xlsx
```
