import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
  magnetic?: boolean;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
};

type ExternalLinkProps = BaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type ActionButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type MagneticButtonProps = LinkButtonProps | ExternalLinkProps | ActionButtonProps;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    showArrow = true,
    className = '',
    magnetic = true,
  } = props;

  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || prefersReducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: relX * 5.5, y: relY * 4 });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const sizeClasses: Record<Size, string> = {
    sm: 'px-4 py-2 text-xs tracking-wide',
    md: 'px-5.5 py-3 text-sm',
    lg: 'px-7 py-3.75 text-sm md:text-[15px]',
  };

  const variantClasses: Record<Variant, string> = {
    primary:
      'bg-[#F4F6FA] text-[#06070A] font-semibold border border-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.4),0_0_24px_-6px_rgba(79,140,255,0.4)] hover:bg-white hover:shadow-[0_12px_28px_-10px_rgba(79,140,255,0.55)]',
    secondary:
      'bg-[#10131C]/90 text-[#F4F6FA] font-medium border border-white/14 hover:border-[#4F8CFF]/50 hover:bg-[#151A27] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
    ghost:
      'bg-transparent text-[#CBD5E1] font-medium border border-transparent hover:text-white px-2 py-1.5',
  };

  const baseClasses = [
    'group relative inline-flex items-center justify-center gap-2.5 rounded-full select-none overflow-hidden',
    'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]',
    'disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
    sizeClasses[size],
    variantClasses[variant],
    className,
  ].join(' ');

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const innerContent = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#4F8CFF]/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
      {variant === 'secondary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-[#4F8CFF]/10 via-transparent to-[#78E2D0]/10"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden">
            <ArrowRight
              className={`h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'translate-x-5 opacity-0' : 'translate-x-0 opacity-100'
              }`}
              aria-hidden="true"
            />
            <ArrowRight
              className={`absolute h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'translate-x-0 opacity-100' : '-translate-x-5 opacity-0'
              }`}
              aria-hidden="true"
            />
          </span>
        )}
      </span>
    </>
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        to={props.to}
        onClick={props.onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={baseClasses}
        style={style}
      >
        {innerContent}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={baseClasses}
        style={style}
      >
        {innerContent}
      </a>
    );
  }

  const {
    children: _c,
    variant: _v,
    size: _s,
    showArrow: _sa,
    className: _cn,
    magnetic: _m,
    ...buttonAttrs
  } = props;

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={baseClasses}
      style={style}
      {...buttonAttrs}
    >
      {innerContent}
    </button>
  );
}
