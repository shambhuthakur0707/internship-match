import React, { useState, useEffect } from "react";
import { cn } from "../../lib/utils";

export function Sheet({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {React.Children.map(children, (child) =>
        child && React.cloneElement(child, { open, setOpen })
      )}
    </>
  );
}

export function SheetTrigger({ children, setOpen, asChild }) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick?.(e); setOpen?.(true); } });
  }
  return <button onClick={() => setOpen?.(true)}>{children}</button>;
}

export function SheetContent({ children, open, setOpen, side = "right", className }) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const positions = {
    right: "inset-y-0 right-0 w-3/4 max-w-sm",
    left: "inset-y-0 left-0 w-3/4 max-w-sm",
    bottom: "inset-x-0 bottom-0 max-h-[85vh]",
    top: "inset-x-0 top-0",
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/50" onClick={() => setOpen?.(false)} />
      <div className={cn("fixed bg-background p-6 shadow-lg border", positions[side], className)}>
        <button
          onClick={() => setOpen?.(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.8536 2.85355C13.0488 2.65829 13.0488 2.34171 12.8536 2.14645C12.6583 1.95118 12.3417 1.95118 12.1464 2.14645L7.5 6.79289L2.85355 2.14645C2.65829 1.95118 2.34171 1.95118 2.14645 2.14645C1.95118 2.34171 1.95118 2.65829 2.14645 2.85355L6.79289 7.5L2.14645 12.1464C1.95118 12.3417 1.95118 12.6583 2.14645 12.8536C2.34171 13.0488 2.65829 13.0488 2.85355 12.8536L7.5 8.20711L12.1464 12.8536C12.3417 13.0488 12.6583 13.0488 12.8536 12.8536C13.0488 12.6583 13.0488 12.3417 12.8536 12.1464L8.20711 7.5L12.8536 2.85355Z" fill="currentColor" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}
