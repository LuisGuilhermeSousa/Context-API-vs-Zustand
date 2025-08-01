import type React from "react";

export type ProductProps = {
  id: number;
  name: string;
  type: string;
};

export interface IProductContext {
  products: ProductProps[];
  addProduct: (product: ProductProps) => void;
  removeProduct: (productsId: number) => void;
}

export type ProductsProviderProps = {
  children: React.ReactNode;
};
