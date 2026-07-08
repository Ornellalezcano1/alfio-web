import Link from 'next/link';
import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary';

// ... (skipping some type defs for brevity in this mental model, wait, I MUST replace the exact lines)

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}

type ButtonAsButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonAsLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({ 
  variant = 'primary', 
  children, 
  className = '', 
  icon = false, 
  href, 
  ...props 
}: ButtonProps) {
  
  const baseClasses = "group relative inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full font-bold text-center tracking-wide transition-all duration-500 border focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] focus:ring-offset-2 focus:ring-offset-[#050508]";
  
  const variants = {
    primary: "bg-[#6a3fa0] text-white hover:bg-[#8b5cf6] shadow-[0_0_25px_rgba(106,63,160,0.6)] hover:shadow-[0_0_40px_rgba(139,92,246,0.9)] border-[#8b5cf6]/50",
    secondary: "bg-white text-[#0A0A0E] hover:bg-[#8b5cf6] hover:text-white shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(139,92,246,0.9)] border-transparent hover:border-[#8b5cf6]/50"
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  const renderContent = () => (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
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
