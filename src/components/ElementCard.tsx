import React from 'react';
import { Element, ElementCategory } from '@/data/elements';

interface ElementCardProps {
  element: Element;
  size?: 'small' | 'medium' | 'large';
  isDragging?: boolean;
  onDragStart?: (e: React.DragEvent, element: Element) => void;
  onClick?: (element: Element) => void;
}

const categoryClassMap: Record<ElementCategory, string> = {
  'alkali-metal': 'element-alkali-metal',
  'alkaline-earth': 'element-alkaline-earth',
  'transition-metal': 'element-transition-metal',
  'post-transition': 'element-post-transition',
  'metalloid': 'element-metalloid',
  'nonmetal': 'element-nonmetal',
  'halogen': 'element-halogen',
  'noble-gas': 'element-noble-gas',
  'lanthanide': 'element-lanthanide',
  'actinide': 'element-actinide',
};

const sizeClasses = {
  small: 'w-14 h-14 p-1',
  medium: 'w-20 h-20 p-2',
  large: 'w-28 h-28 p-3',
};

export const ElementCard: React.FC<ElementCardProps> = ({
  element,
  size = 'medium',
  isDragging = false,
  onDragStart,
  onClick,
}) => {
  const handleDragStart = (e: React.DragEvent) => {
    if (onDragStart) {
      onDragStart(e, element);
    }
  };

  const handleClick = () => {
    if (onClick) {
      onClick(element);
    }
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={handleClick}
      className={`
        element-card
        ${categoryClassMap[element.category]}
        ${sizeClasses[size]}
        ${isDragging ? 'dragging' : ''}
        flex flex-col items-center justify-center
        text-foreground select-none
        animate-fade-in
      `}
    >
      <span className="text-[10px] opacity-70 font-mono">{element.atomicNumber}</span>
      <span className={`font-bold ${size === 'small' ? 'text-lg' : size === 'medium' ? 'text-2xl' : 'text-3xl'}`}>
        {element.symbol}
      </span>
      {size !== 'small' && (
        <>
          <span className="text-[9px] opacity-80 truncate w-full text-center">{element.nameFa}</span>
          <span className="text-[8px] opacity-60 font-mono">{element.atomicMass.toFixed(2)}</span>
        </>
      )}
    </div>
  );
};

export default ElementCard;
