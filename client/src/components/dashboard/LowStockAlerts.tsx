"use client";
import { useGetLowStockAlertsQuery } from "../../features/inventory/inventorySlice";
import { AlertTriangle } from "lucide-react";
export default function LowStockAlerts() {
  const { data: alerts = [], isLoading } = useGetLowStockAlertsQuery();
  if (isLoading) return <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 animate-pulse h-40" />;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
      <h3 className="font-semibold text-white flex items-center gap-2 mb-4"><AlertTriangle className="w-4 h-4 text-yellow-400" />Low Stock Alerts ({alerts.length})</h3>
      {alerts.length === 0 ? <p className="text-slate-500 text-sm">All stock levels healthy</p> : (
        <div className="space-y-2">
          {alerts.slice(0,5).map((p: any) => (
            <div key={p._id} className="flex items-center justify-between py-2 border-b border-slate-800">
              <div><p className="text-white text-sm font-medium">{p.name}</p><p className="text-slate-500 text-xs">{p.sku}</p></div>
              <div className="text-right"><p className="text-yellow-400 text-sm font-semibold">{p.variants[0]?.stockQty ?? 0} left</p><p className="text-slate-500 text-xs">Reorder: {p.variants[0]?.reorderPoint}</p></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
