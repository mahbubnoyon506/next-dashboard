import { ReactNode } from "react";

interface CardProps {
  title?: string;
  children: ReactNode;
  onClick?: () => void;
}

export default function Card({ title, children, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-lg transition"
    >
      {title && <h2 className="text-lg font-semibold mb-2">{title}</h2>}
      <div>{children}</div>
    </div>
  );
}
