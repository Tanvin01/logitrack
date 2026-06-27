import { configureStore } from "@reduxjs/toolkit";
import { inventoryApi } from "./features/inventory/inventorySlice";
export const store = configureStore({
  reducer: { [inventoryApi.reducerPath]: inventoryApi.reducer },
  middleware: (gDM) => gDM().concat(inventoryApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
