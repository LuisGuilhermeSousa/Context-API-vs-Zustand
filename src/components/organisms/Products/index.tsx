import Card from "../../molecules/Card";
import { useProductsStore } from "../../../store/products/useProductsStore";
import { ProductContainer } from "./styles";
import CodeBlock from "../../molecules/CodeBlock";

const Products = () => {
  const {
    state: { products },
    actions: { addProduct, removeProduct },
  } = useProductsStore();

  const newProduct = { id: 1, name: "Computer", type: "electronic" };

  const codeString = `export const useProductsStore = create<IUseProductsStore>((set) => ({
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
  }));`;

  return (
    <ProductContainer>
      <Card>
        <h2>Products</h2>

        <button onClick={() => addProduct(newProduct)}>Add</button>
        <button onClick={() => removeProduct(1)}>Remove</button>

        {products?.map((product) => (
          <p key={product?.id}>{product?.name}</p>
        ))}
      </Card>
      <CodeBlock codeString={codeString} />
    </ProductContainer>
  );
};

export default Products;
