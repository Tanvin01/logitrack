import LowStockAlerts from "../components/dashboard/LowStockAlerts";
import InventoryTable from "../components/dashboard/InventoryTable";
import { Package, Truck, AlertTriangle, TrendingUp } from "lucide-react";
export default function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[{label:"Total SKUs",value:"4,821",icon:Package,color:"blue"},{label:"In Stock",value:"4,205",icon:TrendingUp,color:"green"},{label:"Low Stock",value:"38",icon:AlertTriangle,color:"yellow"},{label:"Shipments",value:"12",icon:Truck,color:"purple"}].map(({label,value,icon:Icon,color})=>(
          <div key={label} className="bg-slate-900 border border-slate-700 rounded-xl p-5">
            <div className="flex items-center gap-2 text-slate-400 text-sm mb-2"><Icon className="w-4 h-4"/>{label}</div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2"><InventoryTable/></div>
        <LowStockAlerts/>
      </div>
    </div>
  );
}
