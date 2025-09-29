// features/productSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import uuid from "react-native-uuid"; // safer in React Native

export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string; // URI of product image
}

interface ProductState {
  items: Product[];
}

const initialState: ProductState = {
  items: [],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Omit<Product, "id">>) => {
      const newProduct: Product = {
        id: uuid.v4().toString(), // generates a unique string ID
        ...action.payload,
      };
      state.items.push(newProduct);
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
  },
});

export const { addProduct, removeProduct, updateProduct } = productSlice.actions;
export default productSlice.reducer;
