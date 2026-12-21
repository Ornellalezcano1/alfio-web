interface ArrowIconProps {
  direction?: 'left' | 'right' | 'up-right' | 'down';
  className?: string;
}

export function ArrowIcon({ direction = 'right', className = 'h-4 w-4' }: ArrowIconProps) {
  const paths = {
    left: 'M19 12H5m0 0 6-6m-6 6 6 6',
    right: 'M5 12h14m0 0-6-6m6 6-6 6',
    'up-right': 'M7 17 17 7M7 7h10v10',
    down: 'M12 5v14m0 0-6-6m6 6 6-6',
  };

  return (
    <svg className={`inline-block shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[direction]} />
    </svg>
  );
}
