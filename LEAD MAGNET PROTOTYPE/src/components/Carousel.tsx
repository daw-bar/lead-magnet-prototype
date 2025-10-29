import React, { useEffect, useState, useRef } from 'react';
interface CarouselProps {
  children: React.ReactNode[];
  className?: string;
}
export const Carousel: React.FC<CarouselProps> = ({
  children,
  className = ''
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setStartX(e.clientX);
    setIsDragging(true);
  };
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
  };
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const endX = e.changedTouches[0].clientX;
    const diffX = endX - startX;
    if (diffX > 50 && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    } else if (diffX < -50 && activeIndex < children.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
    setIsDragging(false);
  };
  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const endX = e.clientX;
    const diffX = endX - startX;
    if (diffX > 50 && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    } else if (diffX < -50 && activeIndex < children.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
    setIsDragging(false);
  };
  useEffect(() => {
    if (containerRef.current) {
      const scrollPosition = activeIndex * (containerRef.current.offsetWidth * 0.8);
      containerRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);
  return <div className={`w-full ${className}`}>
      <div ref={containerRef} className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory touch-pan-x" style={{
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
        {children.map((child, index) => <div key={index} className="min-w-[80%] pr-4 snap-start" style={{
        scrollSnapAlign: 'start',
        transform: `translateX(${index === 0 ? '0' : '0'}px)`
      }}>
            {child}
          </div>)}
      </div>
      <div className="flex justify-center mt-4">
        {children.map((_, index) => <button key={index} onClick={() => handleDotClick(index)} className={`h-2 w-2 rounded-full mx-1 ${index === activeIndex ? 'bg-primary' : 'bg-gray-300'}`} aria-label={`Go to slide ${index + 1}`} />)}
      </div>
    </div>;
};