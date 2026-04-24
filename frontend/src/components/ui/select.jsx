import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";

export function Select({ value, onValueChange, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative" data-value={value}>
      {React.Children.map(children, (child) =>
        child && React.cloneElement(child, { open, setOpen, value, onValueChange })
      )}
    </div>
  );
}

export function SelectTrigger({ children, open, setOpen, className, ...props }) {
  return (
    <button
      type="button"
      onClick={() => setOpen?.(!open)}
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
      <svg className="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
    </button>
  );
}

export function SelectValue({ placeholder, value }) {
  const display = value && value !== "all" ? value : placeholder || "Select...";
  return <span className="truncate">{display}</span>;
}

export function SelectContent({ children, open, setOpen, value, onValueChange, className }) {
  if (!open) return null;
  return (
    <div className={cn(
      "absolute z-50 top-full left-0 mt-1 w-full min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 max-h-60 overflow-y-auto",
      className
    )}>
      <div className="p-1">
        {React.Children.map(children, (child) =>
          child && React.cloneElement(child, {
            onSelect: (val) => { onValueChange?.(val); setOpen?.(false); },
            selected: value,
          })
        )}
      </div>
    </div>
  );
}

export function SelectItem({ value, children, onSelect, selected, className }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(value)}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground transition-colors text-left",
        selected === value && "bg-accent text-accent-foreground font-medium",
        className
      )}
    >
      {children}
    </button>
  );
}
