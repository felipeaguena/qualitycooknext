import { ReactNode } from 'react';

type ButtonMain2Props = {
  children: ReactNode;
};

export default function ButtonMain2({ children }: ButtonMain2Props) {
  return (
    <button className="bg-white text-orange-500 font-bold px-6 py-3 rounded flex items-center gap-2">
      {children}
    </button>
  );
}
