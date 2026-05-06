import { ReactNode } from 'react';

type ButtonMainProps = {
  children: ReactNode;
};

export default function ButtonMain({ children }: ButtonMainProps) {
  return (
    <button className="bg-orange-500 text-white px-6 py-3 rounded flex items-center gap-2">
      {children}
    </button>
  );
}