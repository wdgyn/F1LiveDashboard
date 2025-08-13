// src/components/DriverDot.tsx
import React from 'react';

type Props = {
  x: number;
  y: number;
  color: string;
  label?: string;
};

export const DriverDot: React.FC<Props> = ({ x, y, color, label }) => (
  <g>
    <circle cx={x} cy={y} r={20} fill={color} stroke="black" strokeWidth={4} />
    {label && (
      <text x={x + 25} y={y + 5} fontSize={40} fill="white">
        {label}
      </text>
    )}
  </g>
);
