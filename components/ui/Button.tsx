import Link from 'next/link';
import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'filter';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  active?: boolean;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}

type ButtonAsButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonAsLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({
  variant = 'primary',
  size = 'md',
  active = false,
  children,
  className = '',
  icon = false,
  href,
  ...props
}: ButtonProps) {

  const baseClasses = "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium text-center tracking-wide transition-all duration-300 border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050508] active:scale-[0.98] select-none cursor-pointer pointer-events-auto touch-manipulation";

  const sizeClasses = {
    sm: "px-4.5 py-2.5 text-[13px] md:text-xs min-h-[42px]",
    md: "px-6 py-3.5 text-sm md:text-sm min-h-[46px]",
    lg: "px-8 py-4 text-sm md:text-base min-h-[52px]"
  };

  const variants = {
    primary: "bg-[#6A3FA0] text-white hover:bg-[#552580] border-[#6A3FA0]/50 shadow-[0_0_20px_rgba(106,63,160,0.35)] hover:shadow-[0_0_30px_rgba(106,63,160,0.6)]",
    secondary: "bg-white text-[#0A0A0E] hover:bg-[#6A3FA0] hover:text-white border-transparent hover:border-[#6A3FA0]/50 shadow-md",
    outline: "bg-[#6A3FA0] text-white border-[#6A3FA0] shadow-[0_0_16px_rgba(106,63,160,0.25)] hover:bg-[#552580] hover:border-[#552580]",
    ghost: "bg-transparent text-[#e5e4e2]/80 hover:text-[#6A3FA0] border-transparent hover:bg-white/5",
    filter: active
      ? "bg-[#6A3FA0] text-white border-[#6A3FA0] shadow-[0_0_15px_rgba(106,63,160,0.4)] font-semibold"
      : "bg-white/5 text-[#e5e4e2]/70 hover:text-white hover:bg-white/10 border-white/10 font-normal"
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variants[variant]} ${className}`;

  const renderContent = () => (
    <>
      <span className="relative z-10 leading-snug md:leading-none">{children}</span>
      {icon && (
        <ArrowIcon className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {renderContent()}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {renderContent()}
    </button>
  );
}
