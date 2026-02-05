import { configureStore } from "@reduxjs/toolkit";
import pageReducer from "./pages/pagereRucer";
import { Provider } from "react-redux";
import productReducer from "./products/productReducer.js";
import cartReducer from "./carts/cartReducer.js";

export const store = configureStore({
  reducer: {
    pages: pageReducer,
    products: productReducer,
    carts: cartReducer,
  },
  devTools: true,
});
