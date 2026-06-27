import InventoryTable from "../components/dashboard/InventoryTable";
import { Search, Filter, Plus } from "lucide-react";
export default function InventoryPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Inventory</h1>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-medium"><Plus className="w-4 h-4"/>Add Product</button>
      </div>
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"/><input placeholder="Search by name, SKU..." className="w-full bg-slate-800 border border-slate-600 rounded-xl pl-9 pr-4 py-2 text-white text-sm focus:outline-none focus:border-blue-500"/></div>
        <button className="flex items-center gap-2 bg-slate-800 border border-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm"><Filter className="w-4 h-4"/>Filter</button>
      </div>
      <InventoryTable/>
    </div>
  );
}
