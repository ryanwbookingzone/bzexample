import { AI } from './actions';
import { ReactNode } from 'react';

export default function AgentLayout({ children }: { children: ReactNode }) {
  return (
    <AI>
      {children}
    </AI>
  );
}



