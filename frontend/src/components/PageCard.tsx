import React from "react";
import type { ReactNode } from "react";
import "../styles/PageCard.css";

interface PageCardProps {
  children: ReactNode;
}

const PageCard: React.FC<PageCardProps> = ({ children }) => {
  return <div className="page-card">{children}</div>;
};

export default PageCard;
