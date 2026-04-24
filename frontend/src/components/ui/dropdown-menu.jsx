import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";

export function DropdownMenu({ children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      {React.Children.map(children, (child) =>
        child && React.cloneElement(child, { open, setOpen })
      )}
    </div>
  );
}

export function DropdownMenuTrigger({ children, open, setOpen, asChild }) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick?.(e); setOpen?.(!open); } });
  }
  return <button onClick={() => setOpen?.(!open)}>{children}</button>;
}

export function DropdownMenuContent({ children, open, setOpen, align = "end", className }) {
  if (!open) return null;
  return (
    <div className={cn(
      "absolute z-50 mt-2 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
      align === "end" ? "right-0" : "left-0",
      className
    )}>
      {React.Children.map(children, (child) =>
        child && (child.type === DropdownMenuItem ? React.cloneElement(child, { closeMenu: () => setOpen?.(false) }) : child)
      )}
    </div>
  );
}

export function DropdownMenuLabel({ children, className }) {
  return <div className={cn("px-2 py-1.5 text-sm font-semibold", className)}>{children}</div>;
}

export function DropdownMenuSeparator({ className }) {
  return <div className={cn("-mx-1 my-1 h-px bg-muted", className)} />;
}

export function DropdownMenuItem({ children, onClick, closeMenu, className, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground text-left",
        className
      )}
      onClick={(e) => { onClick?.(e); closeMenu?.(); }}
      {...props}
    >
      {children}
    </button>
  );
}
