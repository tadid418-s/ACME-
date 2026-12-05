'use client';

import React, { useRef } from 'react';

const CardContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const localRef = ref || containerRef;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = typeof localRef === 'function' ? null : localRef?.current;
    if (!container) return;

    const { clientX, clientY } = e;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / rect.height) * 5;
    const rotateY = ((rect.width / 2 - x) / rect.width) * 5;

    container.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const container = typeof localRef === 'function' ? null : localRef?.current;
    if (container) {
      container.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div
      ref={localRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${className}`}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s linear',
      }}
      {...props}
    >
      {children}
    </div>
  );
});
CardContainer.displayName = 'CardContainer';

const CardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={className}
    style={{
      transformStyle: 'preserve-3d',
    }}
    {...props}
  />
));
CardBody.displayName = 'CardBody';

interface CardItemProps extends React.HTMLAttributes<HTMLDivElement> {
  translateZ?: number;
  as?: string;
}

const CardItem = React.forwardRef<HTMLDivElement, CardItemProps>(
  ({ className, translateZ = 0, ...props }, ref) => (
    <div
      ref={ref}
      className={className}
      style={{
        transformStyle: 'preserve-3d',
        transform: `translateZ(${translateZ}px)`,
      }}
      {...props}
    />
  )
);
CardItem.displayName = 'CardItem';

export { CardContainer, CardBody, CardItem };
