import type { ReactNode } from "react";

import { CardContainer } from "./styles";

interface ICardProps {
  children: ReactNode;
}

const Card = ({ children }: ICardProps) => {
  return <CardContainer>{children}</CardContainer>;
};

export default Card;
