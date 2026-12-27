import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface ButtonProps {
  href: string;
  icon?: string;
  iconAfter?: boolean;
  iconSize?: number;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'lg';
  block?: boolean;
  children: ReactNode;
}

export function Button({ href, icon, iconAfter = false, iconSize, variant = 'primary', size = 'lg', block = false, children }: ButtonProps) {
  const iconNode = icon && <Icon name={icon} size={iconSize ?? (size === 'sm' ? 18 : 20)} />;
  return (
    <a className={`btn btn--${variant} btn--${size} ${block ? 'btn--block' : ''}`} href={href}>
      {!iconAfter && iconNode}
      <span className="t">{children}</span>
      {iconAfter && iconNode}
    </a>
  );
}
