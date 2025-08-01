import { createContext, useCallback, useContext, useState } from "react";
import type {
  IProductContext,
  ProductProps,
  ProductsProviderProps,
} from "../../types/productsTypes";

const ProductContext = createContext<IProductContext>({} as IProductContext);

export const ProductProvider = ({ children }: ProductsProviderProps) => {
  const [products, setProducts] = useState<ProductProps[]>([]);

  const addProduct = useCallback((product: ProductProps) => {
    setProducts((prev) => [...prev, product]);
  }, []);

  const removeProduct = useCallback(
    (ProductId: number) => {
      const newProducts = products.filter(
        (product) => product?.id !== ProductId
      );
      setProducts(newProducts);
    },
    [products]
  );

  return (
    <ProductContext.Provider value={{ products, addProduct, removeProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContext;

export const useProduct = () => useContext(ProductContext);
