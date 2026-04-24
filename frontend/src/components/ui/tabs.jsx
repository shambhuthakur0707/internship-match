import React, { useState, createContext, useContext } from "react";
import { cn } from "../../lib/utils";

const TabsContext = createContext({ value: "", setValue: () => {} });

export function Tabs({ defaultValue, children, className }) {
  const [value, setValue] = useState(defaultValue || "");
  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div className={cn("w-full", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }) {
  return (
    <div className={cn("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground gap-1", className)}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, className, ...props }) {
  const { value: current, setValue } = useContext(TabsContext);
  const active = current === value;
  return (
    <button
      type="button"
      onClick={() => setValue(value)}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer",
        active ? "bg-background text-foreground shadow-sm" : "hover:bg-background/50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }) {
  const { value: current } = useContext(TabsContext);
  if (current !== value) return null;
  return <div className={cn("mt-2", className)}>{children}</div>;
}
