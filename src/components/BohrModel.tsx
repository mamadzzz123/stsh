import React from 'react';
import { Element } from '@/data/elements';

interface BohrModelProps {
  elements: Element[];
  size?: number;
}

const getElectronShells = (atomicNumber: number): number[] => {
  const shells: number[] = [];
  let remaining = atomicNumber;
  const maxPerShell = [2, 8, 18, 32, 32, 18, 8];
  
  for (let i = 0; i < maxPerShell.length && remaining > 0; i++) {
    const inThisShell = Math.min(remaining, maxPerShell[i]);
    shells.push(inThisShell);
    remaining -= inThisShell;
  }
  
  return shells;
};

export const BohrModel: React.FC<BohrModelProps> = ({ elements, size = 200 }) => {
  const centerX = size / 2;
  const centerY = size / 2;
  const baseOrbitRadius = size * 0.15;
  const orbitSpacing = size * 0.08;

  // For ionic compounds, show both atoms
  if (elements.length === 2) {
    const [cation, anion] = elements[0].electronegativity! < elements[1].electronegativity! 
      ? [elements[0], elements[1]] 
      : [elements[1], elements[0]];
    
    const cationShells = getElectronShells(cation.atomicNumber - cation.valenceElectrons);
    const anionShells = getElectronShells(anion.atomicNumber + cation.valenceElectrons);

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="absolute inset-0">
          {/* Connection line */}
          <line
            x1={size * 0.3}
            y1={centerY}
            x2={size * 0.7}
            y2={centerY}
            stroke="hsl(var(--ionic-bond))"
            strokeWidth="3"
            strokeDasharray="8,4"
            className="animate-pulse"
          />
          
          {/* Cation (left) */}
          <g transform={`translate(${size * 0.3}, ${centerY})`}>
            {/* Nucleus */}
            <circle
              cx="0"
              cy="0"
              r={size * 0.06}
              fill="hsl(var(--primary))"
              className="animate-pulse-glow"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="hsl(var(--primary-foreground))"
              fontSize="12"
              fontWeight="bold"
            >
              {cation.symbol}⁺
            </text>
            
            {/* Orbits */}
            {cationShells.map((electrons, shellIndex) => {
              const orbitRadius = baseOrbitRadius + shellIndex * orbitSpacing * 0.6;
              return (
                <g key={`cation-shell-${shellIndex}`}>
                  <circle
                    cx="0"
                    cy="0"
                    r={orbitRadius}
                    fill="none"
                    stroke="hsl(var(--primary) / 0.3)"
                    strokeWidth="1"
                    className="bohr-orbit"
                  />
                  {Array.from({ length: electrons }).map((_, eIndex) => {
                    const angle = (eIndex / electrons) * 2 * Math.PI;
                    const x = Math.cos(angle) * orbitRadius;
                    const y = Math.sin(angle) * orbitRadius;
                    return (
                      <circle
                        key={`cation-e-${shellIndex}-${eIndex}`}
                        cx={x}
                        cy={y}
                        r="3"
                        fill="hsl(var(--primary))"
                        className="bohr-electron"
                        style={{
                          animation: `electron-orbit ${3 + shellIndex}s linear infinite`,
                          transformOrigin: '0 0',
                        }}
                      />
                    );
                  })}
                </g>
              );
            })}
          </g>
          
          {/* Anion (right) */}
          <g transform={`translate(${size * 0.7}, ${centerY})`}>
            {/* Nucleus */}
            <circle
              cx="0"
              cy="0"
              r={size * 0.06}
              fill="hsl(var(--destructive))"
              className="animate-pulse-glow"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="hsl(var(--foreground))"
              fontSize="12"
              fontWeight="bold"
            >
              {anion.symbol}⁻
            </text>
            
            {/* Orbits */}
            {anionShells.map((electrons, shellIndex) => {
              const orbitRadius = baseOrbitRadius + shellIndex * orbitSpacing * 0.6;
              return (
                <g key={`anion-shell-${shellIndex}`}>
                  <circle
                    cx="0"
                    cy="0"
                    r={orbitRadius}
                    fill="none"
                    stroke="hsl(var(--destructive) / 0.3)"
                    strokeWidth="1"
                    className="bohr-orbit"
                  />
                  {Array.from({ length: electrons }).map((_, eIndex) => {
                    const angle = (eIndex / electrons) * 2 * Math.PI;
                    const x = Math.cos(angle) * orbitRadius;
                    const y = Math.sin(angle) * orbitRadius;
                    return (
                      <circle
                        key={`anion-e-${shellIndex}-${eIndex}`}
                        cx={x}
                        cy={y}
                        r="3"
                        fill="hsl(var(--destructive))"
                        className="bohr-electron"
                        style={{
                          animation: `electron-orbit ${3 + shellIndex}s linear infinite reverse`,
                          transformOrigin: '0 0',
                        }}
                      />
                    );
                  })}
                </g>
              );
            })}
          </g>
          
          {/* Transfer arrow */}
          <path
            d={`M ${size * 0.45} ${centerY - 30} Q ${size * 0.5} ${centerY - 45} ${size * 0.55} ${centerY - 30}`}
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="2"
            markerEnd="url(#arrowhead)"
          />
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="hsl(var(--accent))"
              />
            </marker>
          </defs>
          <text
            x={size * 0.5}
            y={centerY - 50}
            textAnchor="middle"
            fill="hsl(var(--accent))"
            fontSize="10"
          >
            انتقال e⁻
          </text>
        </svg>
        
        {/* Labels */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-around text-xs text-muted-foreground">
          <span>کاتیون</span>
          <span>آنیون</span>
        </div>
      </div>
    );
  }

  // Single element
  const element = elements[0];
  const shells = getElectronShells(element.atomicNumber);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        {/* Nucleus */}
        <circle
          cx={centerX}
          cy={centerY}
          r={size * 0.08}
          fill="hsl(var(--primary))"
          className="animate-pulse-glow"
        />
        <text
          x={centerX}
          y={centerY + 4}
          textAnchor="middle"
          fill="hsl(var(--primary-foreground))"
          fontSize="14"
          fontWeight="bold"
        >
          {element.symbol}
        </text>
        
        {/* Electron shells */}
        {shells.map((electrons, shellIndex) => {
          const orbitRadius = baseOrbitRadius + shellIndex * orbitSpacing;
          return (
            <g key={`shell-${shellIndex}`}>
              {/* Orbit ring */}
              <circle
                cx={centerX}
                cy={centerY}
                r={orbitRadius}
                fill="none"
                stroke="hsl(var(--primary) / 0.3)"
                strokeWidth="1"
                className="bohr-orbit"
              />
              
              {/* Electrons */}
              {Array.from({ length: electrons }).map((_, eIndex) => {
                const angle = (eIndex / electrons) * 2 * Math.PI - Math.PI / 2;
                const x = centerX + Math.cos(angle) * orbitRadius;
                const y = centerY + Math.sin(angle) * orbitRadius;
                return (
                  <circle
                    key={`e-${shellIndex}-${eIndex}`}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="hsl(var(--primary))"
                    className="bohr-electron"
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default BohrModel;
