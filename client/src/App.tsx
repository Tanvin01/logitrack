"use client";
import { Provider } from "react-redux";
import { store } from "./store";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import DashboardPage from "./pages/DashboardPage";
import InventoryPage from "./pages/InventoryPage";
import ShipmentsPage from "./pages/ShipmentsPage";
import Sidebar from "./components/layout/Sidebar";
export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ style:{ background:"#1e293b",color:"#fff",border:"1px solid #334155" } }}/>
        <div className="flex h-screen bg-slate-950 overflow-hidden">
          <Sidebar/>
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<DashboardPage/>}/>
              <Route path="/inventory" element={<InventoryPage/>}/>
              <Route path="/shipments" element={<ShipmentsPage/>}/>
              <Route path="*" element={<Navigate to="/" replace/>}/>
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </Provider>
  );
}
