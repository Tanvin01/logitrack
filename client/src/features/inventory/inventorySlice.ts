import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../../store";

export interface Product {
  _id: string;
  sku: string;
  name: string;
  category: string;
  barcode?: string;
  variants: Variant[];
  supplier: { _id: string; name: string };
  imageUrl?: string;
  active: boolean;
  totalStock: number;
  availableStock: number;
  isLowStock: boolean;
}

export interface Variant {
  _id: string;
  name: string;
  sku: string;
  stockQty: number;
  reserved: number;
  warehouseLocation: string;
  reorderPoint: number;
  unitCost: number;
}

export interface StockAdjustment {
  variantSku: string;
  quantity: number; // positive = add, negative = remove
  reason: string;
  reference?: string;
}

// RTK Query API slice
export const inventoryApi = createApi({
  reducerPath: "inventoryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL + "/api",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<
      { products: Product[]; total: number },
      { page?: number; limit?: number; category?: string; lowStock?: boolean; search?: string }
    >({
      query: (params) => ({ url: "/inventory", params }),
      providesTags: ["Product"],
    }),

    getProduct: builder.query<Product, string>({
      query: (id) => `/inventory/${id}`,
      providesTags: (_result, _err, id) => [{ type: "Product", id }],
    }),

    adjustStock: builder.mutation<void, { productId: string; adjustment: StockAdjustment }>({
      query: ({ productId, adjustment }) => ({
        url: `/inventory/${productId}/adjust`,
        method: "POST",
        body: adjustment,
      }),
      invalidatesTags: ["Product"],
    }),

    getLowStockAlerts: builder.query<Product[], void>({
      query: () => "/inventory/alerts/low-stock",
      providesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useAdjustStockMutation,
  useGetLowStockAlertsQuery,
} = inventoryApi;
