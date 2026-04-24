import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";

export function Slider({ min = 0, max = 100, step = 1, value = [0, 100], onValueChange, className, ...props }) {
  const [vals, setVals] = useState(value);

  useEffect(() => { setVals(value); }, [value[0], value[1]]);

  const handleChange = (idx, newVal) => {
    const next = [...vals];
    next[idx] = Number(newVal);
    if (idx === 0 && next[0] > next[1]) next[0] = next[1];
    if (idx === 1 && next[1] < next[0]) next[1] = next[0];
    setVals(next);
    onValueChange?.(next);
  };

  const pctLeft = ((vals[0] - min) / (max - min)) * 100;
  const pctRight = ((vals[1] - min) / (max - min)) * 100;

  return (
    <div className={cn("relative w-full h-6 flex items-center", className)} {...props}>
      <div className="absolute w-full h-2 bg-secondary rounded-full" />
      <div
        className="absolute h-2 bg-primary rounded-full"
        style={{ left: `${pctLeft}%`, width: `${pctRight - pctLeft}%` }}
      />
      <input
        type="range" min={min} max={max} step={step} value={vals[0]}
        onChange={(e) => handleChange(0, e.target.value)}
        className="absolute w-full h-2 opacity-0 cursor-pointer z-10"
      />
      <input
        type="range" min={min} max={max} step={step} value={vals[1]}
        onChange={(e) => handleChange(1, e.target.value)}
        className="absolute w-full h-2 opacity-0 cursor-pointer z-20"
      />
      <div className="absolute w-4 h-4 bg-primary rounded-full border-2 border-background shadow-sm" style={{ left: `calc(${pctLeft}% - 8px)` }} />
      <div className="absolute w-4 h-4 bg-primary rounded-full border-2 border-background shadow-sm" style={{ left: `calc(${pctRight}% - 8px)` }} />
    </div>
  );
}
