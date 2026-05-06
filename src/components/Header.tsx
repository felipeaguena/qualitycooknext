import Image from 'next/image';
import ButtonMain from './ButtonMain';
import { MessageCircleCheck } from 'lucide-react';

export default function Header() {
  type Menu = {
    nome: string;
    link: string;
  };

  const menu: Menu[] = [
    { nome: 'Início', link: '/' },
    { nome: 'A Quality Cook', link: '/sobre' },
    { nome: 'Serviços', link: '/servicos' },
    { nome: 'Contato', link: '/contato' },
  ];

  return (
    <div className="flex items-center justify-between p-4 width-full">
      <a href="">
        <Image src="/window.svg" alt="Logo" width={50} height={50} />
      </a>
      <ul className="flex gap-4">
        {menu.map((item) => (
          <a href={item.link} className="text-decoration-none font-bold text-l" key={item.link}>
            <li className="p-4">{item.nome}</li>
          </a>
        ))}
      </ul>
      <ButtonMain><MessageCircleCheck /> Orçamento</ButtonMain>
    </div>
  );
}
