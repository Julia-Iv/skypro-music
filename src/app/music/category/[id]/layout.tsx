import { ReactNode } from 'react';

interface CategoryLayoutProps {
  children: ReactNode;
}

export default function CategoryLayout({ children }: CategoryLayoutProps) {
  return <section style={{ flex: 1 }}>{children}</section>;
}
