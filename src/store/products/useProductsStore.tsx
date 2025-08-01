import { create } from "zustand";
import type { ProductProps } from "../../types/productsTypes";

interface IActionsProps {
  addProduct: (product: ProductProps) => void;
  removeProduct: (productId: number) => void;
}

interface IUseProductsStore {
  state: {
    products: ProductProps[];
  };
  actions: IActionsProps;
}

export const useProductsStore = create<IUseProductsStore>((set) => ({
  state: {
    products: [],
  },
  actions: {
    addProduct: (product: ProductProps) =>
      set((state) => ({
        state: { products: [...state.state.products, product] },
      })),
    removeProduct: (productId: number) => {
      set((state) => ({
        state: {
          products: state.state.products.filter(
            (product) => product?.id !== productId
          ),
        },
      }));
    },
  },
}));
