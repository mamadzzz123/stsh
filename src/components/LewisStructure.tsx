import React from 'react';
import { Element } from '@/data/elements';

interface LewisStructureProps {
  elements: Element[];
  size?: number;
}

export const LewisStructure: React.FC<LewisStructureProps> = ({ elements, size = 200 }) => {
  const centerX = size / 2;
  const centerY = size / 2;

  // Simple diatomic molecule (like H2, O2, N2, Cl2)
  if (elements.length === 2 && elements[0].symbol === elements[1].symbol) {
    const element = elements[0];
    const bondCount = element.symbol === 'N' ? 3 : element.symbol === 'O' ? 2 : 1;
    
    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          {/* Left atom */}
          <circle
            cx={size * 0.3}
            cy={centerY}
            r={size * 0.12}
            fill="none"
            stroke="hsl(var(--covalent-bond))"
            strokeWidth="2"
          />
          <text
            x={size * 0.3}
            y={centerY + 5}
            textAnchor="middle"
            fill="hsl(var(--foreground))"
            fontSize="16"
            fontWeight="bold"
          >
            {element.symbol}
          </text>
          
          {/* Right atom */}
          <circle
            cx={size * 0.7}
            cy={centerY}
            r={size * 0.12}
            fill="none"
            stroke="hsl(var(--covalent-bond))"
            strokeWidth="2"
          />
          <text
            x={size * 0.7}
            y={centerY + 5}
            textAnchor="middle"
            fill="hsl(var(--foreground))"
            fontSize="16"
            fontWeight="bold"
          >
            {element.symbol}
          </text>
          
          {/* Bonds */}
          {Array.from({ length: bondCount }).map((_, i) => {
            const offset = (i - (bondCount - 1) / 2) * 8;
            return (
              <line
                key={`bond-${i}`}
                x1={size * 0.42}
                y1={centerY + offset}
                x2={size * 0.58}
                y2={centerY + offset}
                stroke="hsl(var(--covalent-bond))"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          
          {/* Lone pairs for outer atoms */}
          {element.valenceElectrons > bondCount && (
            <>
              {/* Left lone pairs */}
              <circle cx={size * 0.18} cy={centerY - 8} r="3" fill="hsl(var(--accent))" />
              <circle cx={size * 0.18} cy={centerY + 8} r="3" fill="hsl(var(--accent))" />
              
              {/* Right lone pairs */}
              <circle cx={size * 0.82} cy={centerY - 8} r="3" fill="hsl(var(--accent))" />
              <circle cx={size * 0.82} cy={centerY + 8} r="3" fill="hsl(var(--accent))" />
            </>
          )}
        </svg>
        
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <span className="text-xs text-muted-foreground">
            پیوند {bondCount === 1 ? 'یگانه' : bondCount === 2 ? 'دوگانه' : 'سه‌گانه'}
          </span>
        </div>
      </div>
    );
  }

  // Heteronuclear molecules (like H2O, CO2, HCl)
  if (elements.length === 2) {
    const [el1, el2] = elements;
    
    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          {/* Left atom */}
          <circle
            cx={size * 0.3}
            cy={centerY}
            r={size * 0.1}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
          />
          <text
            x={size * 0.3}
            y={centerY + 5}
            textAnchor="middle"
            fill="hsl(var(--foreground))"
            fontSize="14"
            fontWeight="bold"
          >
            {el1.symbol}
          </text>
          
          {/* Right atom */}
          <circle
            cx={size * 0.7}
            cy={centerY}
            r={size * 0.1}
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="2"
          />
          <text
            x={size * 0.7}
            y={centerY + 5}
            textAnchor="middle"
            fill="hsl(var(--foreground))"
            fontSize="14"
            fontWeight="bold"
          >
            {el2.symbol}
          </text>
          
          {/* Single bond */}
          <line
            x1={size * 0.4}
            y1={centerY}
            x2={size * 0.6}
            y2={centerY}
            stroke="hsl(var(--covalent-bond))"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Electron dots around atoms */}
          {/* Left atom electrons */}
          <circle cx={size * 0.2} cy={centerY} r="3" fill="hsl(var(--primary))" />
          
          {/* Right atom electrons */}
          <circle cx={size * 0.8} cy={centerY - 8} r="3" fill="hsl(var(--accent))" />
          <circle cx={size * 0.8} cy={centerY + 8} r="3" fill="hsl(var(--accent))" />
          
          {/* Shared electrons indicator */}
          <circle cx={size * 0.5} cy={centerY - 10} r="2" fill="hsl(var(--covalent-bond))" />
          <circle cx={size * 0.5} cy={centerY + 10} r="2" fill="hsl(var(--covalent-bond))" />
        </svg>
        
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <span className="text-xs text-muted-foreground">پیوند کوالانسی</span>
        </div>
      </div>
    );
  }

  // Triatomic or larger molecules
  const centralAtom = elements.find(el => el.valenceElectrons >= 3) || elements[0];
  const terminalAtoms = elements.filter(el => el !== centralAtom);
  
  const isLinear = centralAtom.valenceElectrons === 4 && terminalAtoms.length === 2;
  const isBent = centralAtom.symbol === 'O' || centralAtom.symbol === 'S';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        {/* Central atom */}
        <circle
          cx={centerX}
          cy={centerY}
          r={size * 0.1}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
        />
        <text
          x={centerX}
          y={centerY + 5}
          textAnchor="middle"
          fill="hsl(var(--foreground))"
          fontSize="14"
          fontWeight="bold"
        >
          {centralAtom.symbol}
        </text>
        
        {terminalAtoms.map((atom, index) => {
          let x, y;
          if (isLinear) {
            x = index === 0 ? size * 0.2 : size * 0.8;
            y = centerY;
          } else if (isBent) {
            const angle = index === 0 ? -Math.PI / 4 : -3 * Math.PI / 4;
            x = centerX + Math.cos(angle) * size * 0.3;
            y = centerY + Math.sin(angle) * size * 0.3;
          } else {
            const angle = (index / terminalAtoms.length) * 2 * Math.PI - Math.PI / 2;
            x = centerX + Math.cos(angle) * size * 0.3;
            y = centerY + Math.sin(angle) * size * 0.3;
          }
          
          return (
            <g key={`terminal-${index}`}>
              {/* Bond line */}
              <line
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="hsl(var(--covalent-bond))"
                strokeWidth="3"
                strokeLinecap="round"
              />
              
              {/* Terminal atom */}
              <circle
                cx={x}
                cy={y}
                r={size * 0.08}
                fill="none"
                stroke="hsl(var(--accent))"
                strokeWidth="2"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill="hsl(var(--foreground))"
                fontSize="12"
                fontWeight="bold"
              >
                {atom.symbol}
              </text>
            </g>
          );
        })}
        
        {/* Lone pairs on central atom if bent */}
        {isBent && (
          <>
            <circle cx={centerX} cy={centerY + size * 0.15} r="3" fill="hsl(var(--muted-foreground))" />
            <circle cx={centerX + 8} cy={centerY + size * 0.15} r="3" fill="hsl(var(--muted-foreground))" />
          </>
        )}
      </svg>
      
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <span className="text-xs text-muted-foreground">
          ساختار {isLinear ? 'خطی' : isBent ? 'خمیده' : 'چندوجهی'}
        </span>
      </div>
    </div>
  );
};

export default LewisStructure;
