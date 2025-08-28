"use client";

import React, { createContext, useContext } from "react";

const SelectorContext = createContext({
  formatNumber: (n: number) => `$${n.toFixed(2)}`,
});

export const SelectorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const formatNumber = (n: number) => `$${n.toFixed(2)}`;
  return (
    <SelectorContext.Provider value={{ formatNumber }}>
      {children}
    </SelectorContext.Provider>
  );
};

export const useSelectorContext = () => {
  const ctx = useContext(SelectorContext);
  if (!ctx)
    throw new Error("useSelectorContext must be used inside SelectorProvider");
  return ctx;
};
