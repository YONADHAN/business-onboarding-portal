import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface TextLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
}

export const TextLink = ({ to, children, className = '' }: TextLinkProps) => (
  <Link to={to} className={`font-medium text-navy-700 hover:text-navy-900 hover:underline ${className}`}>
    {children}
  </Link>
);
