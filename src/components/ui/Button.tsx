import type { ReactNode, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  to?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  'aria-label'?: string;
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-lime text-background hover:bg-lime-soft hover:shadow-glow-lime',
  secondary: 'bg-card/70 text-white border border-white/15 hover:bg-card-light hover:border-white/30',
  outline: 'bg-white/[0.03] text-white border border-white/35 backdrop-blur-sm hover:border-white hover:bg-white/10',
  ghost: 'bg-transparent text-white hover:text-lime',
};

const iconStyles: Record<Variant, string> = {
  primary: '',
  secondary: '',
  outline: 'border-l border-white/30 pl-3',
  ghost: '',
};

const baseClasses =
  'group/btn inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 font-label text-[15px] font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50';

export default function Button({
  children,
  variant = 'primary',
  className = '',
  icon,
  to,
  href,
  type = 'button',
  disabled,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = `${baseClasses} ${variantStyles[variant]} ${className}`;
  const wrapperClass = className.includes('w-full') ? 'block w-full' : 'inline-block';

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span
          className={`flex text-base transition-transform duration-300 group-hover/btn:translate-x-1 ${iconStyles[variant]}`}
        >
          {icon}
        </span>
      )}
    </>
  );

  const motionProps = { whileTap: { scale: 0.97 } };

  if (to) {
    return (
      <motion.div {...motionProps} className={wrapperClass}>
        <Link to={to} className={classes} onClick={onClick} {...rest}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <motion.div {...motionProps} className={wrapperClass}>
        <a
          href={href}
          className={classes}
          onClick={onClick}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...rest}
        >
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button {...motionProps} type={type} disabled={disabled} onClick={onClick} className={classes} {...rest}>
      {content}
    </motion.button>
  );
}
