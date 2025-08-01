import type { ReactNode } from "react";
import { UserProvider } from "./users";
import { ProductProvider } from "./products";

interface IAppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: IAppProviderProps) => {
  return (
    <UserProvider>
      <ProductProvider>{children}</ProductProvider>
    </UserProvider>
  );
};
