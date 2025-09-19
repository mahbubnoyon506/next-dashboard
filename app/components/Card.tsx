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
      className="bg-[#3C3C3C] h-full flex flex-col gap-2 rounded-xl shadow p-4 cursor-pointer hover:shadow-lg transition"
    >
      {title && <h2 className="text-lg font-semibold capitalize">{title}</h2>}
      <div>{children}</div>
    </div>
  );
}
