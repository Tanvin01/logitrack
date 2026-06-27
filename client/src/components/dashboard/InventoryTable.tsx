"use client";
import { useGetProductsQuery, useAdjustStockMutation } from "../../features/inventory/inventorySlice";
import { useState } from "react";
import toast from "react-hot-toast";
export default function InventoryTable() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetProductsQuery({ page });
  const [adjustStock] = useAdjustStockMutation();
  if (isLoading) return <div className="bg-slate-900 border border-slate-700 rounded-xl p-8 text-center text-slate-500">Loading...</div>;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
        <h3 className="font-semibold text-white">Inventory ({data?.total ?? 0})</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-700">{["SKU","Name","Category","Stock","Status"].map(h => <th key={h} className="text-left px-5 py-3 text-slate-400 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {data?.products.map((p: any) => (
              <tr key={p._id} className="border-b border-slate-800 hover:bg-slate-800/40">
                <td className="px-5 py-3 text-slate-400 font-mono text-xs">{p.sku}</td>
                <td className="px-5 py-3 text-white font-medium">{p.name}</td>
                <td className="px-5 py-3 text-slate-300">{p.category}</td>
                <td className="px-5 py-3 text-white font-semibold">{p.totalStock}</td>
                <td className="px-5 py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${p.isLowStock ? "bg-yellow-500/10 text-yellow-400" : "bg-green-500/10 text-green-400"}`}>{p.isLowStock ? "Low Stock" : "In Stock"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
